import boto3
from botocore.exceptions import ClientError
from minio import Minio
from minio.error import S3Error
from app.config import settings
import io
from typing import Optional


class StorageClient:
    def __init__(self):
        self.endpoint = settings.storage_endpoint
        self.access_key = settings.storage_access_key
        self.secret_key = settings.storage_secret_key
        self.bucket = settings.storage_bucket
        self.region = settings.storage_region
        
        # Initialize MinIO client
        self.client = Minio(
            self.endpoint.replace("http://", "").replace("https://", ""),
            access_key=self.access_key,
            secret_key=self.secret_key,
            secure=self.endpoint.startswith("https://")
        )
        
        # Initialize boto3 client for S3 compatibility
        self.s3_client = boto3.client(
            's3',
            endpoint_url=self.endpoint,
            aws_access_key_id=self.access_key,
            aws_secret_access_key=self.secret_key,
            region_name=self.region
        )
        
        self._ensure_bucket_exists()
    
    def _ensure_bucket_exists(self):
        """Ensure the bucket exists"""
        try:
            if not self.client.bucket_exists(self.bucket):
                self.client.make_bucket(self.bucket)
        except S3Error as e:
            print(f"Error creating bucket: {e}")
    
    def upload_file(self, file_data: bytes, object_name: str, content_type: str) -> str:
        """Upload file to storage and return CDN URL"""
        try:
            # Upload using MinIO client
            self.client.put_object(
                self.bucket,
                object_name,
                io.BytesIO(file_data),
                length=len(file_data),
                content_type=content_type
            )
            
            # Return CDN URL
            return f"{self.endpoint}/{self.bucket}/{object_name}"
            
        except S3Error as e:
            print(f"Error uploading file: {e}")
            raise
    
    def delete_file(self, object_name: str) -> bool:
        """Delete file from storage"""
        try:
            self.client.remove_object(self.bucket, object_name)
            return True
        except S3Error as e:
            print(f"Error deleting file: {e}")
            return False
    
    def get_file_url(self, object_name: str) -> str:
        """Get public URL for file"""
        return f"{self.endpoint}/{self.bucket}/{object_name}"
    
    def generate_presigned_url(self, object_name: str, expiration: int = 3600) -> str:
        """Generate presigned URL for file access"""
        try:
            url = self.s3_client.generate_presigned_url(
                'get_object',
                Params={'Bucket': self.bucket, 'Key': object_name},
                ExpiresIn=expiration
            )
            return url
        except ClientError as e:
            print(f"Error generating presigned URL: {e}")
            raise


# Global storage client instance
storage_client = StorageClient()
