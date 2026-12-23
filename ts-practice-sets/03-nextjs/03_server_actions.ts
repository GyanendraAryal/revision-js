// Topic: Typing Server Actions ('use server')
"use server";

export interface ActionState {
  success: boolean;
  message: string;
}

// TODO 1: Type `prevState` as `ActionState` and `formData` as `FormData`
// Return type should be `Promise<ActionState>`
export async function createPostAction(prevState: any, formData: any): Promise<any> {
  const title = formData.get("title");

  if (typeof title !== "string" || title.trim().length < 3) {
    return { success: false, message: "Title must be at least 3 characters." };
  }

  // Simulate DB insert...
  return { success: true, message: `Created post: ${title}` };
}
