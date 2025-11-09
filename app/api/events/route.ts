import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import Event from '@/models/Event';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// GET all events
export async function GET(req: NextRequest) {
  try {
    await dbConnect();

    const events = await Event.find({}).sort({ eventDate: -1 });

    return NextResponse.json({ events }, { status: 200 });
  } catch (error: any) {
    console.error('Error fetching events:', error);
    return NextResponse.json(
      { message: 'Error fetching events', error: error.message },
      { status: 500 }
    );
  }
}

// POST - Create new event (public access)
export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const eventName = formData.get('eventName') as string;
    const eventDate = formData.get('eventDate') as string;
    const clubName = formData.get('clubName') as string;
    const posterFile = formData.get('poster') as File;

    if (!eventName || !eventDate || !clubName || !posterFile) {
      return NextResponse.json(
        { message: 'Event name, date, club name, and poster are required' },
        { status: 400 }
      );
    }

    // Convert file to base64 for Cloudinary upload
    const bytes = await posterFile.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64Image = `data:${posterFile.type};base64,${buffer.toString('base64')}`;

    // Upload to Cloudinary
    const uploadResponse = await cloudinary.uploader.upload(base64Image, {
      folder: 'event-posters',
      resource_type: 'auto',
    });

    await dbConnect();

    const event = await Event.create({
      eventName,
      eventDate: new Date(eventDate),
      posterUrl: uploadResponse.secure_url,
      posterPublicId: uploadResponse.public_id,
      clubName,
    });

    return NextResponse.json(
      { message: 'Event created successfully', event },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating event:', error);
    return NextResponse.json(
      { message: 'Error creating event', error: error.message },
      { status: 500 }
    );
  }
}

// DELETE - Delete event
export async function DELETE(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json(
        { message: 'Unauthorized. Please login.' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const eventId = searchParams.get('id');

    if (!eventId) {
      return NextResponse.json(
        { message: 'Event ID is required' },
        { status: 400 }
      );
    }

    await dbConnect();

    const event = await Event.findById(eventId);

    if (!event) {
      return NextResponse.json(
        { message: 'Event not found' },
        { status: 404 }
      );
    }

    // Check if user is admin (specific email check)
    const adminEmails = ['tanaymitra9@gmail.com'];
    if (!adminEmails.includes(session.user?.email || '')) {
      return NextResponse.json(
        { message: 'Only admin can delete events' },
        { status: 403 }
      );
    }

    // Delete image from Cloudinary
    if (event.posterPublicId) {
      await cloudinary.uploader.destroy(event.posterPublicId);
    }

    await Event.findByIdAndDelete(eventId);

    return NextResponse.json(
      { message: 'Event deleted successfully' },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error deleting event:', error);
    return NextResponse.json(
      { message: 'Error deleting event', error: error.message },
      { status: 500 }
    );
  }
}
