"use client";

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { Profile } from "../../Types/types";

interface ProfileDisplayProps {
  profile: Profile;
}

export default function ProfileDisplay({ profile }: ProfileDisplayProps) {
  return (
    <div
      className="flex justify-center items-center p-6 flex-1"
    >
      <Card
        className="w-full max-w-md"
      >
        <CardHeader>
          <CardTitle
            className="text-2xl text-primary font-bold"
          >
            Manager Profile
          </CardTitle>
        </CardHeader>
        <CardContent
          className="space-y-4"
        >
            <Label
              className="text-sm font-medium text-muted-foreground"
            >
              Username
            </Label>
            <p
              className="text-lg text-primary font-semibold">
                {profile?.username || "N/A"}
              </p>
            <Label
              className="text-sm font-medium text-muted-foreground"
              >
              Email
            </Label>
            <p
              className="text-lg text-primary font-semibold">
                {profile?.email || "N/A"}
            </p>
            <Label
              className="text-sm font-medium text-muted-foreground"
            >
              Phone Number
            </Label>
            <p 
              className="text-lg text-primary font-semibold"
            >
              {profile?.phoneNumber || "N/A"}
            </p>
        </CardContent>
        <CardFooter>
          <Button asChild className="w-full">
            <Link href="/managers/profile/edit">
              Edit Profile
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
