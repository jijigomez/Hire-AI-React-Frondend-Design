
from rest_framework.permissions import BasePermission, SAFE_METHODS


class IsRecruiterOrReadOnly(BasePermission):

    def has_permission(self, request, view):

        if request.method in SAFE_METHODS:
            return True

        if not request.user.is_authenticated:
            return False

        profile = getattr(request.user, 'profile', None)

        return profile is not None and profile.role == 'recruiter'

    def has_object_permission(self, request, view, obj):

        if request.method in SAFE_METHODS:
            return True

        return obj.recruiter_id == request.user.id
