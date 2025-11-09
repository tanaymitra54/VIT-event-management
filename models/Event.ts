import mongoose, { Schema, model, models } from 'mongoose';

export interface IEvent {
  _id?: string;
  eventName: string;
  eventDate: Date;
  posterUrl: string;
  posterPublicId: string;
  clubName: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const EventSchema = new Schema<IEvent>({
  eventName: {
    type: String,
    required: [true, 'Event name is required'],
  },
  eventDate: {
    type: Date,
    required: [true, 'Event date is required'],
  },
  posterUrl: {
    type: String,
    required: [true, 'Poster image is required'],
  },
  posterPublicId: {
    type: String,
    required: true,
  },
  clubName: {
    type: String,
    required: [true, 'Club name is required'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

EventSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

export default models.Event || model<IEvent>('Event', EventSchema);
