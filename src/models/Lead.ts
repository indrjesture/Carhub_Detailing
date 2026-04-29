import mongoose from 'mongoose';

export interface ILead extends mongoose.Document {
  name: string;
  phone: string;
  carModel: string;
  service: string;
  message?: string;
  createdAt: Date;
}

const LeadSchema = new mongoose.Schema<ILead>({
  name: {
    type: String,
    required: [true, 'Please provide a name.'],
    trim: true,
  },
  phone: {
    type: String,
    required: [true, 'Please provide a phone number.'],
    trim: true,
  },
  carModel: {
    type: String,
    required: [true, 'Please provide a car model.'],
    trim: true,
  },
  service: {
    type: String,
    required: [true, 'Please specify the service.'],
  },
  message: {
    type: String,
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Lead || mongoose.model<ILead>('Lead', LeadSchema);
