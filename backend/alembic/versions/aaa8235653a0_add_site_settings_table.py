"""add_site_settings_table

Revision ID: aaa8235653a0
Revises: 9b74d56fea11
Create Date: 2025-10-09 20:27:46.246320

"""
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = 'aaa8235653a0'
down_revision = '9b74d56fea11'
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        'site_settings',
        sa.Column('id', sa.Integer(), nullable=False),
        # General Settings
        sa.Column('site_name', sa.String(), nullable=False, server_default='Fibona CMS'),
        sa.Column('site_tagline', sa.String(), nullable=True),
        sa.Column('default_locale', sa.String(), nullable=False, server_default='en'),
        sa.Column('timezone', sa.String(), nullable=False, server_default='UTC'),
        # Branding
        sa.Column('primary_color', sa.String(), nullable=False, server_default='#1976D2'),
        sa.Column('secondary_color', sa.String(), nullable=False, server_default='#424242'),
        sa.Column('dark_mode_default', sa.Boolean(), nullable=False, server_default='false'),
        sa.Column('logo_asset_id', sa.Integer(), nullable=True),
        sa.Column('favicon_url', sa.String(), nullable=True),
        # Contact Information
        sa.Column('company_name', sa.String(), nullable=True),
        sa.Column('support_email', sa.String(), nullable=True),
        sa.Column('phone_number', sa.String(), nullable=True),
        sa.Column('office_address', sa.String(), nullable=True),
        # Social Links
        sa.Column('twitter_url', sa.String(), nullable=True),
        sa.Column('linkedin_url', sa.String(), nullable=True),
        sa.Column('youtube_url', sa.String(), nullable=True),
        sa.Column('instagram_url', sa.String(), nullable=True),
        # SEO Defaults
        sa.Column('default_seo_title', sa.String(), nullable=True),
        sa.Column('default_seo_description', sa.String(), nullable=True),
        sa.Column('open_graph_image_url', sa.String(), nullable=True),
        # Integrations
        sa.Column('google_analytics_id', sa.String(), nullable=True),
        sa.Column('google_tag_manager_id', sa.String(), nullable=True),
        sa.Column('facebook_pixel_id', sa.String(), nullable=True),
        # Feature Toggles
        sa.Column('show_newsletter_cta', sa.Boolean(), nullable=False, server_default='true'),
        sa.Column('show_client_logos', sa.Boolean(), nullable=False, server_default='true'),
        sa.Column('show_testimonials', sa.Boolean(), nullable=False, server_default='true'),
        sa.Column('enable_blog', sa.Boolean(), nullable=False, server_default='false'),
        sa.Column('enable_comments', sa.Boolean(), nullable=False, server_default='false'),
        # Metadata
        sa.Column('updated_at', sa.DateTime(), nullable=False),
        sa.Column('updated_by', sa.Integer(), nullable=True),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['logo_asset_id'], ['asset.id'], ),
        sa.ForeignKeyConstraint(['updated_by'], ['user.id'], )
    )


def downgrade() -> None:
    op.drop_table('site_settings')
