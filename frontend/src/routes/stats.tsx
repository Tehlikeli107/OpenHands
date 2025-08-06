import React from 'react';

const StatsScreen: React.FC = () => {
  const stats = {
    fileCount: 51997,
    lineCount: 95133,
  };

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-6">Proje İstatistikleri</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-neutral-800 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300">Toplam Dosya Sayısı</h2>
          <p className="text-4xl font-bold text-blue-500 mt-2">{stats.fileCount.toLocaleString()}</p>
        </div>
        <div className="bg-white dark:bg-neutral-800 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300">Toplam Kod Satırı</h2>
          <p className="text-4xl font-bold text-green-500 mt-2">{stats.lineCount.toLocaleString()}</p>
        </div>
      </div>
      <div className="mt-8 text-sm text-gray-500 dark:text-gray-400">
        <p>* Bu istatistikler, `find . -type f | wc -l` ve `find . -name '*' -print0 | xargs -0 wc -l` komutları çalıştırılarak elde edilmiştir.</p>
        <p>* İstatistikler, `.git` klasörü ve diğer yapılandırma dosyalarını da içerebilir.</p>
      </div>
    </div>
  );
};

export default StatsScreen;
