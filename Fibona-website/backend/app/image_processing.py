from PIL import Image
import io
import hashlib
import base64
from typing import Dict, Any, Optional, Tuple
from app.config import settings


def generate_blur_data_url(image_data: bytes, max_size: int = 2000) -> str:
    """Generate a blur data URL for placeholder"""
    try:
        # Open image
        img = Image.open(io.BytesIO(image_data))
        
        # Resize to small size for blur
        img.thumbnail((20, 20), Image.Resampling.LANCZOS)
        
        # Convert to RGB if necessary
        if img.mode != 'RGB':
            img = img.convert('RGB')
        
        # Save as JPEG with low quality
        buffer = io.BytesIO()
        img.save(buffer, format='JPEG', quality=20, optimize=True)
        buffer.seek(0)
        
        # Encode as base64
        encoded = base64.b64encode(buffer.getvalue()).decode()
        
        # Return data URL
        return f"data:image/jpeg;base64,{encoded}"
        
    except Exception as e:
        print(f"Error generating blur data URL: {e}")
        return ""


def generate_image_variants(image_data: bytes, filename: str) -> Dict[str, Any]:
    """Generate WebP and AVIF variants of an image"""
    variants = {}
    
    try:
        # Open original image
        img = Image.open(io.BytesIO(image_data))
        
        # Get original dimensions
        original_width, original_height = img.size
        
        # Convert to RGB if necessary for WebP/AVIF
        if img.mode in ('RGBA', 'LA', 'P'):
            # Create white background for transparent images
            background = Image.new('RGB', img.size, (255, 255, 255))
            if img.mode == 'P':
                img = img.convert('RGBA')
            background.paste(img, mask=img.split()[-1] if img.mode == 'RGBA' else None)
            img = background
        elif img.mode != 'RGB':
            img = img.convert('RGB')
        
        # Generate variants for each size
        for size in settings.image_variants:
            # Calculate new dimensions maintaining aspect ratio
            if original_width > original_height:
                new_width = size
                new_height = int((size * original_height) / original_width)
            else:
                new_height = size
                new_width = int((size * original_width) / original_height)
            
            # Resize image
            resized = img.resize((new_width, new_height), Image.Resampling.LANCZOS)
            
            # Generate WebP variant
            webp_buffer = io.BytesIO()
            resized.save(webp_buffer, format='WebP', quality=85, optimize=True)
            webp_data = webp_buffer.getvalue()
            
            variants[f"webp_{size}"] = {
                "width": new_width,
                "height": new_height,
                "size": len(webp_data),
                "data": webp_data
            }
            
            # Generate AVIF variant if possible
            try:
                avif_buffer = io.BytesIO()
                resized.save(avif_buffer, format='AVIF', quality=80, optimize=True)
                avif_data = avif_buffer.getvalue()
                
                variants[f"avif_{size}"] = {
                    "width": new_width,
                    "height": new_height,
                    "size": len(avif_data),
                    "data": avif_data
                }
            except Exception as e:
                print(f"AVIF generation failed for size {size}: {e}")
                # AVIF is optional, continue without it
        
        return variants
        
    except Exception as e:
        print(f"Error generating image variants: {e}")
        return {}


def calculate_checksum(data: bytes) -> str:
    """Calculate SHA256 checksum of data"""
    return hashlib.sha256(data).hexdigest()


def get_image_dimensions(image_data: bytes) -> Tuple[Optional[int], Optional[int]]:
    """Get width and height of image"""
    try:
        img = Image.open(io.BytesIO(image_data))
        return img.size
    except Exception as e:
        print(f"Error getting image dimensions: {e}")
        return None, None


def validate_image(file_data: bytes, filename: str) -> bool:
    """Validate image file"""
    try:
        # Check file size
        if len(file_data) > settings.max_image_size:
            return False
        
        # Try to open image
        img = Image.open(io.BytesIO(file_data))
        img.verify()
        
        # Check MIME type
        img_format = img.format.lower()
        allowed_formats = ['jpeg', 'jpg', 'png', 'webp', 'avif']
        
        return img_format in allowed_formats
        
    except Exception as e:
        print(f"Image validation failed: {e}")
        return False
