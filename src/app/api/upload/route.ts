
import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { cloudinary } from '@/lib/cloudinary';
import { getAdminSession } from '@/lib/auth';

export const runtime = 'nodejs';

const MAX_IMAGE_PDF_SIZE = 10 * 1024 * 1024; // 10 MB
const MAX_VIDEO_SIZE = 50 * 1024 * 1024; // 50 MB

const allowedFolders: Record<string, string[]> = {
  avatars: ['image/'],
  resumes: ['application/pdf'],
  certificates: ['image/', 'application/pdf'],
  projects: ['image/', 'video/'],
};

function uploadToCloudinary(
  buffer: Buffer,
  options: {
    folder: string;
    public_id: string;
    resource_type: 'image' | 'raw' | 'video';
  }
): Promise<{ secure_url: string }> {
  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(options, (error, result) => {
        if (error || !result) {
          reject(error || new Error('Cloudinary upload failed'));
          return;
        }

        resolve({ secure_url: result.secure_url });
      })
      .end(buffer);
  });
}

export async function POST(request: Request) {
  try {
    const session = await getAdminSession();

    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized: Admin login required' },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const file = formData.get('file');
    const folder = formData.get('folder');

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: 'No valid file provided' },
        { status: 400 }
      );
    }

    if (typeof folder !== 'string' || !allowedFolders[folder]) {
      return NextResponse.json(
        { error: 'Invalid upload folder' },
        { status: 400 }
      );
    }

    const isAllowed = allowedFolders[folder].some((type) =>
      file.type.startsWith(type)
    );

    if (!isAllowed) {
      return NextResponse.json(
        { error: 'File type not allowed for this folder' },
        { status: 400 }
      );
    }

    const isVideo = file.type.startsWith('video/');
    const maxSize = isVideo ? MAX_VIDEO_SIZE : MAX_IMAGE_PDF_SIZE;

    if (file.size === 0 || file.size > maxSize) {
      return NextResponse.json(
        {
          error: `File must be smaller than ${isVideo ? '50 MB' : '10 MB'}`,
        },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    const originalName = file.name.replace(/\.[^/.]+$/, '');
    const safeName = originalName
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 30) || 'upload';

    const extension = file.name.match(/\.[^/.]+$/)?.[0] || '';

    const resourceType: 'image' | 'raw' | 'video' =
      isVideo
        ? 'video'
        : file.type === 'application/pdf'
          ? 'raw'
          : 'image';

    const publicId = `${safeName}_${crypto.randomUUID().slice(0, 8)}${
      resourceType === 'raw' ? extension.toLowerCase() : ''
    }`;

    const result = await uploadToCloudinary(buffer, {
      folder: `portfolio/${folder}`,
      public_id: publicId,
      resource_type: resourceType,
    });

    return NextResponse.json({
      success: true,
      url: result.secure_url,
      name: file.name,
    });
  } catch (error) {
    console.error('Cloudinary upload error:', error);

    return NextResponse.json(
      { error: 'Failed to upload file to Cloudinary' },
      { status: 500 }
    );
  }
}
