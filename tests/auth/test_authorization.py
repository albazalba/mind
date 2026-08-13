from uuid import uuid4

import pytest
from fastapi import HTTPException

from app.models import User
from app.services.auth import assert_account_usable, require_ownership, require_permission


def _user(**kwargs) -> User:
    values = {"email": "a@example.com", "role": "user", "status": "active"}
    values.update(kwargs)
    user = User(**values)
    user.id = uuid4()
    return user


def test_ownership_hides_foreign_resources():
    owner = _user()
    other = _user()
    require_ownership(owner.id, owner)
    with pytest.raises(HTTPException) as err:
        require_ownership(owner.id, other)
    assert err.value.status_code == 404


def test_permission_roles():
    user = _user(role="user")
    researcher = _user(role="researcher")
    admin = _user(role="admin")
    with pytest.raises(HTTPException) as err:
        require_permission(user, "admin")
    assert err.value.status_code == 403
    require_permission(admin, "admin")
    require_permission(researcher, "researcher")
    with pytest.raises(HTTPException):
        require_permission(user, "researcher")


def test_suspended_account_blocked():
    with pytest.raises(HTTPException) as err:
        assert_account_usable(_user(status="suspended"))
    assert err.value.status_code == 403
