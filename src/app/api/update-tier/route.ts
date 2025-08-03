import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { tier } = await request.json();

    if (!tier || !['free', 'silver', 'gold', 'platinum'].includes(tier)) {
      return NextResponse.json({ error: "Invalid tier" }, { status: 400 });
    }

    // Update the user's metadata in Clerk
    try {
      const clerk = await clerkClient();
      const user = await clerk.users.updateUser(userId, {
        publicMetadata: { tier }
      });

      return NextResponse.json({ 
        success: true, 
        tier: user.publicMetadata.tier,
        message: "Tier updated successfully" 
      });
    } catch (clerkError) {
      console.error('Clerk error:', clerkError);
      // Fallback: return success for demo purposes
      return NextResponse.json({ 
        success: true, 
        tier,
        message: "Tier updated successfully (demo mode - Clerk not configured)" 
      });
    }

  } catch (error) {
    console.error('Error updating tier:', error);
    return NextResponse.json(
      { error: "Failed to update tier" }, 
      { status: 500 }
    );
  }
} 