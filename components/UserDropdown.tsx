"use client";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {useRouter} from "next/navigation";
import {Button} from "@/components/ui/button";
import NavItems from "@/components/NavItems";
import {LogOut} from "lucide-react";

const UserDropdown = () => {
    const router = useRouter();
    const handleSignOut = async () =>{
        router.push("/sign-in")
    }
    const user = { name: 'Arun', email: 'contact@gmail.com' };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-3 text-gray-4 hover:text-yellow-500">
                    <Avatar className={"h-8 w-8"}>

                        <AvatarImage src="https://www.bing.com/images/search?view=detailV2&ccid=vmoycMUO&id=B01C19177D7611E8F89D930D58E6E83B4A541BCA&thid=OIP.vmoycMUOmbcs0Vw-1iIdVAHaHa&mediaurl=https%3a%2f%2fcdn.pixabay.com%2fphoto%2f2023%2f02%2f18%2f11%2f00%2ficon-7797704_1280.png&exph=1280&expw=1280&q=stock+profle+user&FORM=IRPRST&ck=8F7C88E894094CBB1FA948F0B6B44572&selectedIndex=2&itb=0" />
                        <AvatarFallback className="bg-yellow-500 text-yellow-900 text-sm font-bold">
                            {user.name[0]}
                        </AvatarFallback>
                    </Avatar>
                    <div className="hidden md-flex flex-col items-start">
                        <span className="text-base font-medium text-gray-400">

                        </span>
                    </div>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="text-gray-400">
                <DropdownMenuLabel>
                    <div className={"flex relative items-center gap-3 py-2"}>
                        <Avatar className={"h-10 w-10"}>

                            <AvatarImage src="https://www.bing.com/images/search?view=detailV2&ccid=vmoycMUO&id=B01C19177D7611E8F89D930D58E6E83B4A541BCA&thid=OIP.vmoycMUOmbcs0Vw-1iIdVAHaHa&mediaurl=https%3a%2f%2fcdn.pixabay.com%2fphoto%2f2023%2f02%2f18%2f11%2f00%2ficon-7797704_1280.png&exph=1280&expw=1280&q=stock+profle+user&FORM=IRPRST&ck=8F7C88E894094CBB1FA948F0B6B44572&selectedIndex=2&itb=0" />
                            <AvatarFallback className="bg-yellow-500 text-yellow-900 text-sm font-bold">
                                {user.name[0]}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                        <span className="text-base font-medium text-gray-400">
                            {user.name}
                        </span>
                            <span className="text-sm text-gray-500">{user.email}</span>
                        </div>
                    </div>

                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-gray-600"/>
                <DropdownMenuItem onClick={handleSignOut} className="text-gray-100 text-md font-medium focus:bg-transparent focus:text-yellow-500 transition-colors cursor-pointer">
                    <LogOut className="h-4 w-4 mr-2 hidden sm:block" />
                      Logout
                </DropdownMenuItem>
                <DropdownMenuSeparator className="hidden sm:block bg-gray-600"/>
                <nav className="sm:hidden">
                    <NavItems />
                </nav>

            </DropdownMenuContent>
        </DropdownMenu>
    )
}
export default UserDropdown