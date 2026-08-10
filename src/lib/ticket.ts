import { prisma } from './db';

export async function generateAspirasiTicket(): Promise<string> {
  const currentYear = new Date().getFullYear();
  const count = await prisma.advocacyReport.count();
  const sequential = String(count + 125).padStart(6, '0');
  return `ASP-${currentYear}-${sequential}`;
}

export async function generateAssistanceTicket(): Promise<string> {
  const currentYear = new Date().getFullYear();
  const count = await prisma.assistanceRequest.count();
  const sequential = String(count + 91).padStart(6, '0');
  return `PDP-${currentYear}-${sequential}`;
}
