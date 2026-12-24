import React, { useState } from 'react';
import { getInitials } from '../../utils';

interface UserAvatarProps {
  src?: string;
  name: string;
  sizeClass?: string;
  textClass?: string;
  borderClass?: string;
}

export const UserAvatar: React.FC<UserAvatarProps> = ({
  src,
  name,
  sizeClass = 'w-9 h-9',
  textClass = 'text-xs',
  borderClass = 'border border-[#333846]',
}) => {
  const [hasError, setHasError] = useState(false);
  const initials = getInitials(name);
  const showImage = Boolean(src) && !hasError;

  return (
    <div
      className={`${sizeClass} rounded-full overflow-hidden shrink-0 ${borderClass} bg-[#1b1e25] flex items-center justify-center`}
    >
      {showImage ? (
        <img
          src={src}
          alt={name || 'Avatar do usuário'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover object-top"
        />
      ) : (
        <span
          className={`${textClass} font-semibold tracking-wider text-[#f4f4f1]`}
        >
          {initials}
        </span>
      )}
    </div>
  );
};
