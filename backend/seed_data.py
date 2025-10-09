#!/usr/bin/env python3
"""
Seed script for Fibona CMS
Creates sample data for development and testing
"""

import sys
import os
sys.path.append(os.path.dirname(__file__))

from sqlmodel import Session, select
from app.database import engine, create_tables
from app.models import User, Service, UseCase, Asset, Taxonomy, SiteSettings, UserRole, Locale, Status
from app.auth import get_password_hash
from datetime import datetime, timedelta

def create_default_settings(db: Session):
    """Create or update default site settings"""
    print("Creating default site settings...")
    
    # Check if settings already exist
    settings = db.exec(select(SiteSettings)).first()
    
    if settings:
        print("Settings already exist, skipping...")
        return
    
    # Create default settings
    settings = SiteSettings(
        site_name="Fibona CMS",
        site_tagline="Your Digital Solutions Partner",
        default_locale=Locale.EN,
        timezone="UTC",
        primary_color="#1976D2",
        secondary_color="#424242",
        dark_mode_default=False,
        company_name="Fibona",
        support_email="support@fibona.com",
        phone_number="+1 (555) 123-4567",
        office_address="123 Business St, Tech City, TC 12345",
        twitter_url="https://twitter.com/fibona",
        linkedin_url="https://linkedin.com/company/fibona",
        default_seo_title="Fibona - Digital Solutions Partner",
        default_seo_description="Leading provider of innovative digital solutions for businesses worldwide.",
        show_newsletter_cta=True,
        show_client_logos=True,
        show_testimonials=True,
        enable_blog=False,
        enable_comments=False,
        updated_at=datetime.utcnow()
    )
    
    db.add(settings)
    db.commit()
    print("✓ Default settings created")


def create_sample_users(db: Session):
    """Create sample users"""
    print("Creating sample users...")
    
    # Check if users already exist
    if db.exec(select(User)).first():
        print("Users already exist, skipping...")
        return
    
    users = [
        User(
            email="admin@fibona.com",
            role=UserRole.ADMIN,
            password_hash=get_password_hash("admin123"),
            first_name="Admin",
            last_name="User",
            is_active=True
        ),
        User(
            email="editor@fibona.com",
            role=UserRole.EDITOR,
            password_hash=get_password_hash("editor123"),
            first_name="Editor",
            last_name="User",
            is_active=True
        ),
        User(
            email="viewer@fibona.com",
            role=UserRole.VIEWER,
            password_hash=get_password_hash("viewer123"),
            first_name="Viewer",
            last_name="User",
            is_active=True
        )
    ]
    
    for user in users:
        db.add(user)
    
    db.commit()
    print(f"Created {len(users)} users")


def create_sample_taxonomies(db: Session):
    """Create sample taxonomies"""
    print("Creating sample taxonomies...")
    
    # Check if taxonomies already exist
    if db.exec(select(Taxonomy)).first():
        print("Taxonomies already exist, skipping...")
        return
    
    taxonomies = [
        Taxonomy(type="service-cat", name="Marine Services", slug="marine-services"),
        Taxonomy(type="service-cat", name="Technical Support", slug="technical-support"),
        Taxonomy(type="service-cat", name="Consulting", slug="consulting"),
        Taxonomy(type="usecase-tag", name="Ship Management", slug="ship-management"),
        Taxonomy(type="usecase-tag", name="Port Operations", slug="port-operations"),
        Taxonomy(type="usecase-tag", name="Safety Compliance", slug="safety-compliance"),
    ]
    
    for taxonomy in taxonomies:
        db.add(taxonomy)
    
    db.commit()
    print(f"Created {len(taxonomies)} taxonomies")


def create_sample_assets(db: Session):
    """Create sample assets"""
    print("Creating sample assets...")
    
    # Check if assets already exist
    if db.exec(select(Asset)).first():
        print("Assets already exist, skipping...")
        return
    
    # Create placeholder assets (in real scenario, these would be uploaded files)
    assets = [
        Asset(
            filename="hero-marine-services.jpg",
            original_filename="hero-marine-services.jpg",
            file_size=1024000,
            mime_type="image/jpeg",
            width=1920,
            height=1080,
            variants={
                "webp_320": {"url": "http://localhost:9000/fibona-assets/hero-marine-services-320.webp", "width": 320, "height": 180, "size": 50000},
                "webp_960": {"url": "http://localhost:9000/fibona-assets/hero-marine-services-960.webp", "width": 960, "height": 540, "size": 200000},
                "webp_1600": {"url": "http://localhost:9000/fibona-assets/hero-marine-services-1600.webp", "width": 1600, "height": 900, "size": 400000}
            },
            checksum="abc123def456",
            cdn_url="http://localhost:9000/fibona-assets/hero-marine-services.jpg",
            blur_data_url="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
        ),
        Asset(
            filename="usecase-gallery-1.jpg",
            original_filename="usecase-gallery-1.jpg",
            file_size=800000,
            mime_type="image/jpeg",
            width=1200,
            height=800,
            variants={
                "webp_320": {"url": "http://localhost:9000/fibona-assets/usecase-gallery-1-320.webp", "width": 320, "height": 213, "size": 40000},
                "webp_960": {"url": "http://localhost:9000/fibona-assets/usecase-gallery-1-960.webp", "width": 960, "height": 640, "size": 150000},
                "webp_1600": {"url": "http://localhost:9000/fibona-assets/usecase-gallery-1-1600.webp", "width": 1200, "height": 800, "size": 300000}
            },
            checksum="def456ghi789",
            cdn_url="http://localhost:9000/fibona-assets/usecase-gallery-1.jpg",
            blur_data_url="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
        ),
        Asset(
            filename="usecase-gallery-2.jpg",
            original_filename="usecase-gallery-2.jpg",
            file_size=900000,
            mime_type="image/jpeg",
            width=1400,
            height=900,
            variants={
                "webp_320": {"url": "http://localhost:9000/fibona-assets/usecase-gallery-2-320.webp", "width": 320, "height": 206, "size": 45000},
                "webp_960": {"url": "http://localhost:9000/fibona-assets/usecase-gallery-2-960.webp", "width": 960, "height": 617, "size": 170000},
                "webp_1600": {"url": "http://localhost:9000/fibona-assets/usecase-gallery-2-1600.webp", "width": 1400, "height": 900, "size": 350000}
            },
            checksum="ghi789jkl012",
            cdn_url="http://localhost:9000/fibona-assets/usecase-gallery-2.jpg",
            blur_data_url="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
        )
    ]
    
    for asset in assets:
        db.add(asset)
    
    db.commit()
    print(f"Created {len(assets)} assets")


def create_sample_services(db: Session):
    """Create sample services"""
    print("Creating sample services...")
    
    # Check if services already exist
    if db.exec(select(Service)).first():
        print("Services already exist, skipping...")
        return
    
    # Get the first asset for hero images
    hero_asset = db.exec(select(Asset)).first()
    
    services = [
        # Persian Service
        Service(
            slug="marine-services",
            locale=Locale.FA,
            title="خدمات دریایی",
            summary="ارائه خدمات تخصصی دریایی با بالاترین استانداردهای بین‌المللی",
            body_rich="<h2>خدمات دریایی تخصصی</h2><p>ما با بیش از 20 سال تجربه در صنعت دریایی، خدمات جامع و تخصصی ارائه می‌دهیم. تیم متخصص ما آماده خدمت‌رسانی به کشتی‌ها و شناورهای مختلف است.</p><h3>خدمات ما شامل:</h3><ul><li>تعمیرات و نگهداری کشتی</li><li>تأمین قطعات و تجهیزات</li><li>مشاوره فنی دریایی</li><li>خدمات ایمنی و امنیت</li></ul>",
            hero_asset_id=hero_asset.id if hero_asset else None,
            seo={
                "title": "خدمات دریایی تخصصی | فیبونا",
                "description": "ارائه خدمات تخصصی دریایی با بالاترین استانداردهای بین‌المللی",
                "canonical": "https://fibona.com/fa/services/marine-services",
                "og_title": "خدمات دریایی تخصصی",
                "og_description": "ارائه خدمات تخصصی دریایی با بالاترین استانداردهای بین‌المللی",
                "og_image": hero_asset.cdn_url if hero_asset else None
            },
            status=Status.PUBLISHED,
            publish_at=datetime.utcnow() - timedelta(days=1)
        ),
        # English Service
        Service(
            slug="marine-services",
            locale=Locale.EN,
            title="Marine Services",
            summary="Professional marine services with the highest international standards",
            body_rich="<h2>Professional Marine Services</h2><p>With over 20 years of experience in the marine industry, we provide comprehensive and specialized services. Our expert team is ready to serve various ships and vessels.</p><h3>Our services include:</h3><ul><li>Ship repair and maintenance</li><li>Parts and equipment supply</li><li>Marine technical consulting</li><li>Safety and security services</li></ul>",
            hero_asset_id=hero_asset.id if hero_asset else None,
            seo={
                "title": "Professional Marine Services | Fibona",
                "description": "Professional marine services with the highest international standards",
                "canonical": "https://fibona.com/en/services/marine-services",
                "og_title": "Professional Marine Services",
                "og_description": "Professional marine services with the highest international standards",
                "og_image": hero_asset.cdn_url if hero_asset else None
            },
            status=Status.PUBLISHED,
            publish_at=datetime.utcnow() - timedelta(days=1)
        ),
        # Technical Support Service (Persian)
        Service(
            slug="technical-support",
            locale=Locale.FA,
            title="پشتیبانی فنی",
            summary="پشتیبانی فنی 24/7 برای تمامی تجهیزات و سیستم‌های دریایی",
            body_rich="<h2>پشتیبانی فنی 24/7</h2><p>تیم پشتیبانی فنی ما به صورت 24 ساعته آماده پاسخگویی و حل مشکلات فنی شما است. ما از آخرین تکنولوژی‌ها و روش‌های روز دنیا استفاده می‌کنیم.</p><h3>خدمات پشتیبانی:</h3><ul><li>پشتیبانی تلفنی و آنلاین</li><li>تعمیرات اضطراری</li><li>نصب و راه‌اندازی</li><li>آموزش و مشاوره</li></ul>",
            seo={
                "title": "پشتیبانی فنی 24/7 | فیبونا",
                "description": "پشتیبانی فنی 24/7 برای تمامی تجهیزات و سیستم‌های دریایی",
                "canonical": "https://fibona.com/fa/services/technical-support"
            },
            status=Status.PUBLISHED,
            publish_at=datetime.utcnow() - timedelta(hours=12)
        ),
        # Technical Support Service (English)
        Service(
            slug="technical-support",
            locale=Locale.EN,
            title="Technical Support",
            summary="24/7 technical support for all marine equipment and systems",
            body_rich="<h2>24/7 Technical Support</h2><p>Our technical support team is available 24/7 to respond and solve your technical issues. We use the latest technologies and modern methods.</p><h3>Support services:</h3><ul><li>Phone and online support</li><li>Emergency repairs</li><li>Installation and setup</li><li>Training and consulting</li></ul>",
            seo={
                "title": "24/7 Technical Support | Fibona",
                "description": "24/7 technical support for all marine equipment and systems",
                "canonical": "https://fibona.com/en/services/technical-support"
            },
            status=Status.PUBLISHED,
            publish_at=datetime.utcnow() - timedelta(hours=12)
        )
    ]
    
    for service in services:
        db.add(service)
    
    db.commit()
    print(f"Created {len(services)} services")


def create_sample_use_cases(db: Session):
    """Create sample use cases"""
    print("Creating sample use cases...")
    
    # Check if use cases already exist
    if db.exec(select(UseCase)).first():
        print("Use cases already exist, skipping...")
        return
    
    # Get assets for gallery
    assets = db.exec(select(Asset)).all()
    gallery_assets = [asset.id for asset in assets[1:3]] if len(assets) > 1 else []
    
    use_cases = [
        # Persian Use Case
        UseCase(
            project="port-optimization",
            event="tehran-2024",
            slug="port-optimization-tehran-2024",
            locale=Locale.FA,
            title="بهینه‌سازی عملیات بندری تهران",
            summary="پروژه موفق بهینه‌سازی عملیات بندری تهران با کاهش 30% زمان تخلیه و افزایش 25% رضایت مشتریان",
            category="مدیریت بندر",
            metrics=["کاهش 30% زمان تخلیه", "افزایش 25% رضایت مشتریان", "صرفه‌جویی 40% در هزینه‌ها"],
            body_rich="<h2>پروژه بهینه‌سازی عملیات بندری تهران</h2><p>این پروژه با هدف بهبود کارایی و کاهش زمان انتظار در بندر تهران اجرا شد. با استفاده از تکنولوژی‌های پیشرفته و روش‌های نوین مدیریت، موفق به دستیابی به نتایج چشمگیری شدیم.</p><h3>نتایج حاصل:</h3><ul><li>کاهش 30% زمان تخلیه کالا</li><li>افزایش 25% رضایت مشتریان</li><li>صرفه‌جویی 40% در هزینه‌های عملیاتی</li><li>بهبود 50% در دقت برنامه‌ریزی</li></ul><p>این پروژه به عنوان نمونه‌ای موفق از نوآوری در صنعت دریایی شناخته می‌شود.</p>",
            gallery=gallery_assets,
            seo={
                "title": "بهینه‌سازی عملیات بندری تهران | فیبونا",
                "description": "پروژه موفق بهینه‌سازی عملیات بندری با کاهش 30% زمان تخلیه",
                "canonical": "https://fibona.com/fa/use-cases/port-optimization/tehran-2024"
            },
            status=Status.PUBLISHED,
            publish_at=datetime.utcnow() - timedelta(days=2)
        ),
        # English Use Case
        UseCase(
            project="port-optimization",
            event="tehran-2024",
            slug="port-optimization-tehran-2024",
            locale=Locale.EN,
            title="Tehran Port Operations Optimization",
            summary="Successful Tehran port operations optimization project with 30% reduction in unloading time and 25% increase in customer satisfaction",
            category="Port Management",
            metrics=["30% reduction in unloading time", "25% increase in customer satisfaction", "40% cost savings"],
            body_rich="<h2>Tehran Port Operations Optimization Project</h2><p>This project was implemented to improve efficiency and reduce waiting time at Tehran Port. Using advanced technologies and modern management methods, we achieved remarkable results.</p><h3>Achieved Results:</h3><ul><li>30% reduction in cargo unloading time</li><li>25% increase in customer satisfaction</li><li>40% savings in operational costs</li><li>50% improvement in planning accuracy</li></ul><p>This project is recognized as a successful example of innovation in the marine industry.</p>",
            gallery=gallery_assets,
            seo={
                "title": "Tehran Port Operations Optimization | Fibona",
                "description": "Successful port operations optimization project with 30% reduction in unloading time",
                "canonical": "https://fibona.com/en/use-cases/port-optimization/tehran-2024"
            },
            status=Status.PUBLISHED,
            publish_at=datetime.utcnow() - timedelta(days=2)
        )
    ]
    
    for use_case in use_cases:
        db.add(use_case)
    
    db.commit()
    print(f"Created {len(use_cases)} use cases")


def main():
    """Main seed function"""
    print("🌱 Starting Fibona CMS seed process...")
    
    # Create tables
    create_tables()
    print("✅ Database tables created")
    
    # Create database session
    with Session(engine) as db:
        # Create sample data
        create_default_settings(db)
        create_sample_users(db)
        create_sample_taxonomies(db)
        create_sample_assets(db)
        create_sample_services(db)
        create_sample_use_cases(db)
    
    print("🎉 Seed process completed successfully!")
    print("\n📋 Sample data created:")
    print("  - Default site settings")
    print("  - 3 users (admin@fibona.com, editor@fibona.com, viewer@fibona.com)")
    print("  - 6 taxonomies (service categories and use case tags)")
    print("  - 3 assets with image variants")
    print("  - 4 services (2 in Persian, 2 in English)")
    print("  - 2 use cases (1 in Persian, 1 in English)")
    print("\n🔑 Default passwords:")
    print("  - admin@fibona.com: admin123")
    print("  - editor@fibona.com: editor123")
    print("  - viewer@fibona.com: viewer123")


if __name__ == "__main__":
    main()
