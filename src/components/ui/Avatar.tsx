// Reusable avatar ui component
interface AvatarProps {
  name: string;
}

const baseStyles =
  "inline-flex items-center justify-center w-[42px] h-[42px] rounded-full bg-avatar-bg text-avatar-text text-base font-bold shrink-0";

const Avatar = ({ name }: AvatarProps) => {
    
  const words = name.trim().split(/\s+/);

  const firstInitial = words[0].charAt(0);
  const lastInitial = words.length > 1 ? words[words.length - 1].charAt(0) : "";

  const initials = (firstInitial + lastInitial).toUpperCase();

  return <div className={baseStyles}>{initials}</div>;
};

export default Avatar;
