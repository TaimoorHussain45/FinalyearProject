/**
 * One-time helper: add dark: counterparts to common admin Tailwind classes.
 * Skips lines that already contain the dark variant for that property.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

const files = [
  'AdminPanel/AdminDashboard.jsx',
  'AdminPanel/OrdersOverview.jsx',
  'AdminPanel/UsersOverview.jsx',
  'AdminPanel/ProductManagement.jsx',
  'AdminPanel/SystemSettings.jsx',
  'AdminPanel/OrderManagement.jsx',
  'AdminPanel/ManageFeedback.jsx',
  'AdminPanel/PromoCodeManagement.jsx',
  'src/components/charts/LiveCharts.jsx',
  'src/Pages/MarketingDashboard.jsx',
];

const replacements = [
  [/bg-white(?![\w-]*dark:)/g, 'bg-white dark:bg-gray-800'],
  [/bg-gray-50(?![\w-]*dark:)/g, 'bg-gray-50 dark:bg-gray-800'],
  [/bg-gray-100(?![\w-]*dark:)/g, 'bg-gray-100 dark:bg-gray-700'],
  [/bg-gray-200(?![\w-]*dark:)/g, 'bg-gray-200 dark:bg-gray-600'],
  [/text-gray-900(?![\w-]*dark:)/g, 'text-gray-900 dark:text-gray-100'],
  [/text-gray-800(?![\w-]*dark:)/g, 'text-gray-800 dark:text-gray-100'],
  [/text-gray-700(?![\w-]*dark:)/g, 'text-gray-700 dark:text-gray-300'],
  [/text-gray-600(?![\w-]*dark:)/g, 'text-gray-600 dark:text-gray-400'],
  [/text-gray-500(?![\w-]*dark:)/g, 'text-gray-500 dark:text-gray-400'],
  [/text-gray-400(?![\w-]*dark:)/g, 'text-gray-400 dark:text-gray-500'],
  [/border-gray-200(?![\w-]*dark:)/g, 'border-gray-200 dark:border-gray-700'],
  [/border-gray-300(?![\w-]*dark:)/g, 'border-gray-300 dark:border-gray-600'],
  [/divide-gray-200(?![\w-]*dark:)/g, 'divide-gray-200 dark:divide-gray-700'],
  [/hover:bg-gray-50(?![\w-]*dark:)/g, 'hover:bg-gray-50 dark:hover:bg-gray-700'],
  [/hover:bg-gray-100(?![\w-]*dark:)/g, 'hover:bg-gray-100 dark:hover:bg-gray-700'],
  [/hover:text-gray-700(?![\w-]*dark:)/g, 'hover:text-gray-700 dark:hover:text-gray-300'],
  [/bg-green-100 text-green-800/g, 'bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300'],
  [/bg-yellow-100 text-yellow-800/g, 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300'],
  [/bg-blue-100 text-blue-800/g, 'bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300'],
  [/bg-red-100 text-red-800/g, 'bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300'],
  [/bg-purple-100 text-purple-800/g, 'bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-300'],
  [/bg-green-50 text-green-800/g, 'bg-green-50 dark:bg-green-900/30 text-green-800 dark:text-green-300'],
  [/bg-red-50 text-red-800/g, 'bg-red-50 dark:bg-red-900/30 text-red-800 dark:text-red-300'],
  [/bg-blue-50 text-blue-800/g, 'bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'],
];

for (const rel of files) {
  const filePath = path.join(root, rel);
  if (!fs.existsSync(filePath)) {
    console.warn('skip missing', rel);
    continue;
  }
  let content = fs.readFileSync(filePath, 'utf8');
  const original = content;
  for (const [pattern, replacement] of replacements) {
    content = content.replace(pattern, replacement);
  }
  if (content !== original) {
    fs.writeFileSync(filePath, content);
    console.log('updated', rel);
  } else {
    console.log('unchanged', rel);
  }
}
