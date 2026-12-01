
from datetime import datetime
from database import Base, engine, SessionLocal
import models

# Create database tables
Base.metadata.create_all(bind=engine)


def sample_date(day, hour=10):
    return datetime(2026, 11, day, hour, 30).isoformat()


with SessionLocal() as db:

    # ---------------- USERS ----------------

    sample_users = [
        ("employee1", "employee123", "employee"),
        ("employee2", "employee123", "employee"),
        ("employee3", "employee123", "employee"),
        ("agent1", "agent123", "agent"),
        ("agent2", "agent123", "agent"),
        ("manager1", "manager123", "manager"),
    ]

    for username, password, role in sample_users:
        user = db.query(models.User).filter(
            models.User.username == username
        ).first()

        if not user:
            db.add(models.User(
                username=username,
                password=password,
                role=role
            ))

    db.commit()

    # ---------------- TICKETS ----------------

    if db.query(models.Ticket).count() == 0:

        employees = db.query(models.User).filter(
            models.User.role == "employee"
        ).order_by(models.User.id).all()

        if not employees:
            raise Exception("No employee users found!")

        sample_tickets = [
            ("Computer not working",
             "My computer suddenly shut down and won't start again.",
             "open", "high", 25),

            ("Internet connection problem",
             "The office internet is extremely slow and disconnects frequently.",
             "open", "medium", 25),

            ("Printer not responding",
             "The printer is connected but does not print documents.",
             "in_progress", "low", 26),

            ("Software installation request",
             "I need Microsoft Office installed on my workstation.",
             "open", "medium", 26),

            ("Company email not working",
             "I cannot send or receive emails using my company account.",
             "closed", "high", 26),

            ("Keyboard malfunction",
             "Several keys on my keyboard have stopped working.",
             "open", "low", 26),

            ("Account locked",
             "My account is locked and I cannot access the company system.",
             "in_progress", "high", 27),

            ("Monitor flickering",
             "My monitor keeps flickering randomly.",
             "open", "medium", 27),

            ("System update failure",
             "The latest system update fails during installation.",
             "closed", "low", 27),

            ("VPN connection failure",
             "I cannot establish a VPN connection when working remotely.",
             "open", "high", 28),

            ("Wireless mouse problem",
             "My wireless mouse disconnects frequently.",
             "in_progress", "low", 28),

            ("New headset request",
             "I need a new headset for online meetings.",
             "open", "medium", 28),

            ("Application keeps crashing",
             "The company application crashes when exporting reports.",
             "closed", "high", 29),

            ("Shared folder access",
             "I cannot access the shared department folder.",
             "open", "medium", 29),

            ("Office phone problem",
             "My office phone has no audio during calls.",
             "closed", "low", 29),
        ]

        created_tickets = []

        for index, item in enumerate(sample_tickets):
            title, description, status, priority, day = item

            employee = employees[index % len(employees)]

            ticket = models.Ticket(
                sender_id=employee.id,
                title=title,
                description=description,
                status=status,
                priority=priority,
                is_shown=True,
                date=sample_date(day, 9 + index % 8)
            )

            db.add(ticket)
            db.flush()

            created_tickets.append(ticket)

        # ---------------- TICKET RESPONSES ----------------

        sample_responses = {
            0: (
                "Computer troubleshooting",
                "Our IT team is investigating the issue. "
                "Please check the power cable and let us know if "
                "the computer starts."
            ),
            2: (
                "Printer troubleshooting",
                "We have identified a printer connection issue. "
                "The printer configuration is being checked."
            ),
            4: (
                "Email issue resolved",
                "Your email account configuration has been corrected. "
                "Please try sending an email again."
            ),
            6: (
                "Account recovery",
                "Your account access is being investigated. "
                "We will update you shortly."
            ),
            8: (
                "System update completed",
                "The system update was successfully installed. "
                "Your computer is now up to date."
            ),
            10: (
                "Mouse replacement",
                "Please visit the IT department to collect a replacement mouse."
            ),
            12: (
                "Application issue resolved",
                "The application error has been fixed. "
                "Please try exporting your report again."
            ),
            14: (
                "Phone issue resolved",
                "The phone audio configuration has been corrected. "
                "Incoming and outgoing calls are working again."
            ),
        }

        for index, (title, description) in sample_responses.items():

            ticket = created_tickets[index]

            response = models.TicketResponse(
                ticket_id=ticket.id,
                title=title,
                description=description,
                date=sample_date(30, 10 + index % 6),
                is_seen=(index % 2 == 0)
            )

            db.add(response)

        db.commit()

    print("Sample database data created successfully!")
    print("Users:", db.query(models.User).count())
    print("Tickets:", db.query(models.Ticket).count())
    print("Responses:", db.query(models.TicketResponse).count())
