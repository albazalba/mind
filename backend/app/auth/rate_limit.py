from __future__ import annotations

import time
from collections import defaultdict, deque
from threading import Lock

from app.config import get_settings

_memory: dict[str, deque[float]] = defaultdict(deque)
_lock = Lock()
_redis = None
_redis_failed = False


def _client():
    global _redis, _redis_failed
    if _redis_failed:
        return None
    if _redis is not None:
        return _redis
    try:
        import redis

        _redis = redis.Redis.from_url(get_settings().redis_url, socket_timeout=0.4)
        _redis.ping()
        return _redis
    except Exception:
        _redis_failed = True
        return None


def allow(key: str, limit: int, window_seconds: int) -> bool:
    client = _client()
    if client is not None:
        try:
            pipe = client.pipeline()
            now = time.time()
            pipe.zremrangebyscore(key, 0, now - window_seconds)
            pipe.zcard(key)
            pipe.zadd(key, {str(now): now})
            pipe.expire(key, window_seconds)
            _, count, _, _ = pipe.execute()
            return int(count) < limit
        except Exception:
            pass
    now = time.time()
    with _lock:
        bucket = _memory[key]
        while bucket and bucket[0] < now - window_seconds:
            bucket.popleft()
        if len(bucket) >= limit:
            return False
        bucket.append(now)
        return True


def reset_limits() -> None:
    with _lock:
        _memory.clear()
