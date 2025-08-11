interface ProgressBarProps {
  watched: number;
  total: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ watched, total }) => {
  const percent = Math.min((watched / total) * 100, 100);

  return (
    <div className="w-full mt-4">
      <div className="relative h-2 bg-gray-200 rounded">
        <div
          className="absolute top-0 left-0 h-2 bg-blue-500 rounded"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="text-sm text-gray-500 mt-1">{Math.floor(percent)}% watched</p>
    </div>
  );
};