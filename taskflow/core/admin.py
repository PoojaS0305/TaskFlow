from django.contrib import admin
from .models import User, Project, Task, Comment, ActivityLog, TimeLog

admin.site.register(User)
admin.site.register(Project)
admin.site.register(Task)
admin.site.register(Comment)
admin.site.register(ActivityLog)
admin.site.register(TimeLog)
