import { prisma } from '../lib/prisma';

export type CreateInquiryInput = {
  type: string;
  name: string;
  email: string;
  message: string;
};

export async function createInquiry(input: CreateInquiryInput) {
  return prisma.inquiry.create({ data: input });
}