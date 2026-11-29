import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";

const Page = async () => {
  const users = await prisma.user.findMany();

  return (
    <div className="min-w-screen min-h-screen flex items-center justify-center">
      {JSON.stringify(users)}
    </div>
  );
};

export default Page;
