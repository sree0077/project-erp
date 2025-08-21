from django.core.management.base import BaseCommand
from authentication.models import User


class Command(BaseCommand):
    help = 'Create sample users for testing'

    def handle(self, *args, **options):
        # Create sample users if they don't exist
        users_data = [
            {
                'email': 'manager@example.com',
                'password': 'manager123',
                'first_name': 'John',
                'last_name': 'Manager',
                'role': 'manager',
                'department': 'Operations'
            },
            {
                'email': 'employee1@example.com',
                'password': 'employee123',
                'first_name': 'Jane',
                'last_name': 'Employee',
                'role': 'employee',
                'department': 'Development'
            },
            {
                'email': 'employee2@example.com',
                'password': 'employee123',
                'first_name': 'Bob',
                'last_name': 'Smith',
                'role': 'employee',
                'department': 'Marketing'
            }
        ]

        for user_data in users_data:
            email = user_data['email']
            if not User.objects.filter(email=email).exists():
                User.objects.create_user(**user_data)
                self.stdout.write(
                    self.style.SUCCESS(f'Successfully created user: {email}')
                )
            else:
                self.stdout.write(
                    self.style.WARNING(f'User already exists: {email}')
                )

        self.stdout.write(
            self.style.SUCCESS('Sample users created successfully!')
        )
