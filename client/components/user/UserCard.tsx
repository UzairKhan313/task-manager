import { Badge } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Role, Workspace } from "@/utils/types";

const getInitials = (name: string) => {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

// Role color mapping
const roleColors: Record<Role, string> = {
  [Role.OWNER]: "bg-purple-100 text-purple-800",
  [Role.ADMIN]: "bg-blue-100 text-blue-800",
  [Role.MEMBER]: "bg-green-100 text-green-800",
  [Role.VIEWER]: "bg-gray-100 text-gray-800",
};

const UserCard = ({ member }: { member: any }) => {
  return (
    <div
      key={member.id}
      className="flex items-center justify-between p-4 rounded-lg border hover:bg-accent/50 transition-colors"
    >
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarImage src={`https://avatar.vercel.sh/${member.user?.email}`} />
          <AvatarFallback>
            {getInitials(member.user?.name || "User")}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-medium">{member.user?.name || "Unknown User"}</p>
          <p className="text-sm text-muted-foreground">
            {member.user?.email || "No email"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Badge className={roleColors[member.role as Role]}>{member.role}</Badge>
        {member.joinedAt && (
          <span className="text-sm text-muted-foreground">
            Joined {new Date(member.joinedAt).toLocaleDateString()}
          </span>
        )}
      </div>
    </div>
  );
};

export default UserCard;
