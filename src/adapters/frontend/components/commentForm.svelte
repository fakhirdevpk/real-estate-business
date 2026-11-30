<script lang="ts">
  import { commentSchema, COMMENT_MAX } from "../lib/schemas/comment";

  let { articleId }: { articleId: number } = $props();

  let content: string = $state("");
  let error: string = $state("");
  let status: "idle" | "sending" | "sent" | "error" = $state("idle");

  const submit = async (e: SubmitEvent) => {
    e.preventDefault();
    error = "";

    const parsed = commentSchema.safeParse({ articleId, content });
    if (!parsed.success) {
      error = parsed.error.issues[0].message;
      return;
    }

    status = "sending";
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) {
        error = (await res.json()).error ?? "Something went wrong";
        status = "error";
        return;
      }
      content = "";
      status = "sent";
    } catch {
      error = "Network error. Try again.";
      status = "error";
    }
  };
</script>

<form class="comment-form" onsubmit={submit}>
  <textarea
    bind:value={content}
    maxlength={COMMENT_MAX}
    placeholder="Write a comment"
    required></textarea>
  <small>{content.length}/{COMMENT_MAX}</small>

  <button type="submit" disabled={status === "sending"}>
    {status === "sending" ? "Sending..." : "Post comment"}
  </button>

  {#if error}<small class="comment-form-error">{error}</small>{/if}
  {#if status === "sent"}<small>Thanks! It will show once approved.</small>{/if}
</form>
