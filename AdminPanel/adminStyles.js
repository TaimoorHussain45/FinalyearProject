import { semanticClassReference } from '../src/config/theme.js';

export const adminInput = semanticClassReference.adminInput;
export const adminCard = semanticClassReference.adminCard;
export const adminCardHeader = semanticClassReference.adminCardHeader;
export const adminSecondaryButton = semanticClassReference.adminSecondaryButton;
export const adminTableRow = semanticClassReference.adminTableRow;
export const adminTableHeader = semanticClassReference.adminTableHeader;
export const adminHeading = semanticClassReference.heading;
export const adminMuted = semanticClassReference.muted;

/** Recharts axis/grid colors keyed by effective theme */
export const chartThemeColors = {
  light: {
    grid: '#E5E7EB',
    axis: '#6B7280',
    tooltipBg: '#FFFFFF',
    tooltipText: '#111827',
    tooltipBorder: '#E5E7EB',
  },
  dark: {
    grid: '#374151',
    axis: '#9CA3AF',
    tooltipBg: '#1F2937',
    tooltipText: '#F9FAFB',
    tooltipBorder: '#374151',
  },
};
