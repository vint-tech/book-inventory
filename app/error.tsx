'use client';

import { useI18n } from '@/lib/i18n/provider';

export default function Error() {
  const { t } = useI18n();

  return (
    <div className="max-w-md p-6 mx-auto bg-white dark:bg-black border border-gray-200 rounded-lg shadow-md">
      <h2 className="mb-4 text-xl font-bold text-center text-gray-900 dark:text-gray-100">
        {t('dbSetupRequired')}
      </h2>
      <p className="text-gray-700">
        {t('dbMissingBefore')}{' '}
        <code className="p-1 font-mono text-red-600 bg-gray-200 dark:bg-gray-800 rounded">
          books
        </code>
        {t('dbMissingMiddle')}{' '}
        <code className="p-1 font-mono text-green-600 bg-gray-200 dark:bg-gray-800 rounded">
          npm run seed
        </code>{' '}
        {t('dbMissingAfter')}
      </p>
    </div>
  );
}
