
from datetime import datetime, timezone

from database import Base, engine, SessionLocal
import models


# Create database tables
Base.metadata.create_all(bind=engine)


def sample_date(day, hour=10, minute=30):
    date = datetime(
        2026, 12, day, hour, minute,
        tzinfo=timezone.utc
    )
    return str(int(date.timestamp() * 1000))


with SessionLocal() as db:

    # ---------------- USERS ----------------

    sample_users = [
        ("employee1", "employee123", "employee", "علی رضایی"),
        ("employee2", "employee123", "employee", "سارا محمدی"),
        ("employee3", "employee123", "employee", "امیر احمدی"),
        ("employee4", "employee123", "employee", "نگار کریمی"),
        ("employee5", "employee123", "employee", "محمد حسینی"),
        ("employee6", "employee123", "employee", "فاطمه کاظمی"),
        ("agent1", "agent123", "agent", "مهدی جعفری"),
        ("agent2", "agent123", "agent", "نرگس موسوی"),
        ("manager1", "manager123", "manager", "رضا حیدری"),
    ]

    for username, password, role, full_name in sample_users:

        user = db.query(models.User).filter(
            models.User.username == username
        ).first()

        if not user:
            db.add(models.User(
                full_name=full_name,
                username=username,
                password=password,
                role=role
            ))
        else:
            user.full_name = full_name

    db.commit()

    # ---------------- TICKETS ----------------

    if db.query(models.Ticket).count() == 0:

        employees = db.query(models.User).filter(
            models.User.role == "employee"
        ).order_by(models.User.id).all()

        if len(employees) < 6:
            raise Exception("Six employee users are required!")

        sample_tickets = [
            (
                "مشکل در ورود به سامانه",
                "هنگام وارد کردن نام کاربری و رمز عبور، با خطای ورود ناموفق مواجه می‌شوم.",
                "open", "urgent", 1, 9, 0
            ),
            (
                "کندی اینترنت شرکت",
                "سرعت اینترنت در ساعات کاری بسیار پایین است و اتصال مرتب قطع می‌شود.",
                "in_progress", "ordinary", 1, 11, 0
            ),
            (
                "خرابی چاپگر واحد اداری",
                "چاپگر به رایانه متصل است اما هیچ سندی را چاپ نمی‌کند.",
                "closed", "ordinary", 1, 14, 0
            ),
            (
                "درخواست نصب نرم‌افزار",
                "برای انجام امور روزانه به نصب نرم‌افزار آفیس روی رایانه‌ام نیاز دارم.",
                "open", "ordinary", 2, 9, 30
            ),
            (
                "مشکل در ارسال ایمیل",
                "ایمیل‌های ارسالی از حساب سازمانی به مقصد نمی‌رسند.",
                "closed", "urgent", 2, 12, 0
            ),
            (
                "خرابی صفحه‌کلید",
                "برخی از کلیدهای صفحه‌کلید کار نمی‌کنند و تایپ کردن دشوار شده است.",
                "open", "ordinary", 2, 15, 0
            ),
            (
                "قفل شدن حساب کاربری",
                "حساب کاربری من قفل شده و امکان ورود به سامانه داخلی را ندارم.",
                "in_progress", "urgent", 3, 8, 30
            ),
            (
                "قطع و وصل شدن ماوس",
                "ماوس بی‌سیم هنگام کار مرتب قطع می‌شود و دوباره اتصال برقرار می‌کند.",
                "open", "ordinary", 3, 10, 0
            ),
            (
                "خطا هنگام به‌روزرسانی سیستم",
                "فرایند به‌روزرسانی ویندوز با خطا متوقف می‌شود.",
                "closed", "ordinary", 3, 13, 0
            ),
            (
                "مشکل اتصال به شبکه داخلی",
                "هنگام اتصال به شبکه داخلی شرکت، دسترسی به پوشه‌های اشتراکی امکان‌پذیر نیست.",
                "open", "urgent", 4, 9, 0
            ),
            (
                "درخواست هدست جدید",
                "برای شرکت در جلسات آنلاین به یک هدست جدید نیاز دارم.",
                "open", "ordinary", 4, 12, 0
            ),
            (
                "باز نشدن نرم‌افزار حسابداری",
                "نرم‌افزار حسابداری پس از اجرا بسته می‌شود و امکان استفاده از آن وجود ندارد.",
                "in_progress", "urgent", 5, 10, 0
            ),
            (
                "مشکل دسترسی به پوشه مشترک",
                "به پوشه اشتراکی واحد خود دسترسی ندارم و پیام عدم مجوز نمایش داده می‌شود.",
                "open", "ordinary", 5, 13, 0
            ),
            (
                "اختلال در تلفن داخلی",
                "هنگام برقراری تماس از طریق تلفن داخلی، صدایی دریافت نمی‌کنم.",
                "closed", "urgent", 6, 9, 0
            ),
            (
                "کندی رایانه هنگام اجرای برنامه‌ها",
                "هنگام اجرای چند برنامه به صورت هم‌زمان، رایانه بسیار کند می‌شود.",
                "open", "ordinary", 6, 14, 0
            ),
        ]

        created_tickets = []

        for index, item in enumerate(sample_tickets):

            title, description, status, priority, day, hour, minute = item

            # Distribute tickets among all six employees
            employee = employees[index % len(employees)]

            ticket = models.Ticket(
                sender_id=employee.id,
                title=title,
                description=description,
                status=status,
                priority=priority,
                is_shown=True,
                date=sample_date(day, hour, minute)
            )

            db.add(ticket)
            db.flush()

            created_tickets.append(ticket)

        # ---------------- TICKET RESPONSES ----------------

        sample_responses = {
            0: (
                "بررسی مشکل ورود",
                "درخواست شما دریافت شد. تیم پشتیبانی در حال بررسی مشکل ورود به سامانه است.",
                1, 10, 0
            ),
            1: (
                "پیگیری مشکل اینترنت",
                "مشکل اتصال شبکه در حال بررسی است. نتیجه بررسی پس از تکمیل اطلاع‌رسانی خواهد شد.",
                1, 13, 0
            ),
            2: (
                "رفع مشکل چاپگر",
                "تنظیمات اتصال چاپگر اصلاح شد و دستگاه اکنون آماده استفاده است.",
                1, 15, 0
            ),
            4: (
                "رفع مشکل ایمیل",
                "تنظیمات حساب ایمیل اصلاح شد. لطفاً ارسال و دریافت پیام را دوباره بررسی کنید.",
                2, 14, 0
            ),
            6: (
                "بررسی حساب کاربری",
                "درخواست بازیابی حساب شما ثبت شده و تیم پشتیبانی در حال پیگیری آن است.",
                3, 10, 0
            ),
            8: (
                "تکمیل به‌روزرسانی",
                "مشکل به‌روزرسانی سیستم برطرف شد و نصب با موفقیت انجام شد.",
                3, 15, 0
            ),
            13: (
                "رفع اختلال تلفن",
                "تنظیمات تلفن داخلی اصلاح شد. لطفاً دوباره تماس برقرار کنید.",
                4, 15, 0
            ),
        }

        for index, (title, description, day, hour, minute) in sample_responses.items():

            ticket = created_tickets[index]

            response = models.TicketResponse(
                ticket_id=ticket.id,
                title=title,
                description=description,
                date=sample_date(day, hour, minute),
                is_seen=False
            )

            db.add(response)

        db.commit()

    print("Sample database data created successfully!")
    print("Users:", db.query(models.User).count())
    print("Employees:", db.query(models.User).filter(
        models.User.role == "employee"
    ).count())
    print("Agents:", db.query(models.User).filter(
        models.User.role == "agent"
    ).count())
    print("Managers:", db.query(models.User).filter(
        models.User.role == "manager"
    ).count())
    print("Tickets:", db.query(models.Ticket).count())
    print("Responses:", db.query(models.TicketResponse).count())
