
import prisma from "@/lib/db";
const Page = async () => {
  const user = await prisma.user.findMany();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <pre className="bg-white p-4 rounded-md shadow-md">{JSON.stringify(user)}</pre>
    </div>
  );
}

export default Page;