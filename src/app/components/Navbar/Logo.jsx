import Image from "next/image";

const Logo = () => {
  return (
    <div className="flex justify-between">
      <Image
        src="/logo.png"
        alt="Care.xyz Logo"
        width={70}
        height={70}
        className="object-contain"
      />
      <div className="flex flex-col leading-tight">
      <h1 className="text-2xl font-bold text-primary">Surrokha</h1>
      <h1 className="text-2xl font-bold text-secondary">সুরক্ষা</h1>
      </div>
    </div>
  );
};

export default Logo;