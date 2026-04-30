export default function AboutUser() {
    const user = {
    name: "Mostafa Magdy",
    email: "mostafama9dy@gmail.com",
    role: "Software Engineer",
    balance: 2500,
    orders: 12,
    image: "https://scontent.fcai19-3.fna.fbcdn.net/v/t39.30808-6/475482574_9515800908470358_1258999011266720386_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=1d70fc&_nc_ohc=tCZjPw_taaQQ7kNvwEryWvM&_nc_oc=AdrpLIKqMs-CuOimvTTVbXSK2iDAFn9b1VvA8md4IaSYOtA9hz56p9ePFB3b_2iT6GA&_nc_zt=23&_nc_ht=scontent.fcai19-3.fna&_nc_gid=IBXnSiuh_Oo-Y-9x-UT0xQ&_nc_ss=7a3a8&oh=00_Af0NqWLquTeFmFHIufvJkg7H9Af6XY9TzaiRalstGEaN3Q&oe=69E56482",
  };

  return (
    <div className="space-y-6">

      <div className="flex items-center gap-6">
        <img 
          src={user.image} 
          alt="Profile" 
          className="w-20 h-20 rounded-full border" 
        />
        <div>
          <h2 className="text-xl font-bold">{user.name}</h2>
          <p className="text-sm opacity-60">{user.email}</p>

          <div className="badge badge-info badge-outline mt-2">{user.role}</div>
        </div>
      </div>

      <div className="flex gap-4">
        <div className="border p-4 rounded flex-1 text-center">
          <p className="text-xs opacity-50">Balance</p>
          <p className="text-lg font-bold">{user.balance} EGP</p>
        </div>
        <div className="border p-4 rounded flex-1 text-center">
          <p className="text-xs opacity-50">Orders</p>
          <p className="text-lg font-bold">{user.orders}</p>
        </div>
      </div>
    </div>
  );
}


