<script lang="ts">
  import { z } from "zod";
  import {
    User,
    Building2,
    Phone,
    Users,
    MessageSquare,
    Upload,
    FileSpreadsheet,
    X,
    ChevronDown,
    Send,
  } from "@lucide/svelte";
  import type { Component } from "svelte";

  // ---------- config ----------
  // digits only, with country code, no "+" (e.g. Pakistan: 923001234567)
  const WHATSAPP_NUMBER = "923000000000";

  const MAX_FILE_MB = 32;
  const MAX_FILE_BYTES = MAX_FILE_MB * 1024 * 1024;
  const ALLOWED_EXTENSIONS = [".csv", ".xlsx", ".xls", ".txt", ".json", ".zip"];
  const LEAD_COUNTS = [
    "500 – 1,000",
    "1,000 – 2,000",
    "2,000 – 3,000",
    "3,000 – 5,000",
    "5,000+",
  ];

  type Field = {
    readonly name: string;
    readonly label: string;
    readonly kind: "text" | "tel" | "select" | "textarea" | "file";
    readonly placeholder: string;
    readonly icon: Component;
    readonly options?: readonly string[];
    readonly half?: boolean;
  };

  const FIELDS: readonly Field[] = [
    {
      name: "name",
      label: "Your name",
      kind: "text",
      placeholder: "Ahmed Khan",
      icon: User,
      half: true,
    },
    {
      name: "business",
      label: "Business name",
      kind: "text",
      placeholder: "Your real estate business",
      icon: Building2,
      half: true,
    },
    {
      name: "phone",
      label: "WhatsApp number",
      kind: "tel",
      placeholder: "+92 300 0000000",
      icon: Phone,
    },
    {
      name: "leads",
      label: "How many leads?",
      kind: "select",
      placeholder: "Select a range",
      icon: Users,
      options: LEAD_COUNTS,
    },
    {
      name: "message",
      label: "Message",
      kind: "textarea",
      placeholder:
        "Tell us about your data: WhatsApp exports, Excel sheets, OLX leads...",
      icon: MessageSquare,
    },
    {
      name: "file",
      label: "Your data file",
      kind: "file",
      placeholder: "",
      icon: Upload,
    },
  ];

  // ---------- zod schema ----------
  const extensionOf = (name: string): string =>
    name.includes(".") ? name.slice(name.lastIndexOf(".")).toLowerCase() : "";

  const fileSchema = z
    .custom<File>(
      (v) => typeof File !== "undefined" && v instanceof File,
      "Upload your data file",
    )
    .refine((f) => ALLOWED_EXTENSIONS.includes(extensionOf(f.name)), {
      message: `Only ${ALLOWED_EXTENSIONS.join(", ")} files are allowed`,
    })
    .refine((f) => f.size > 0, { message: "File is empty" })
    .refine((f) => f.size <= MAX_FILE_BYTES, {
      message: `File must be under ${MAX_FILE_MB}MB`,
    });

  const leadSchema = z.object({
    name: z.string().trim().min(2, "Enter your name"),
    business: z.string().trim().min(2, "Enter your business name"),
    phone: z
      .string()
      .trim()
      .min(1, "Enter your WhatsApp number")
      .refine(
        (v) => {
          const digits = v.replace(/\D/g, "").length;
          return /^\+?[\d\s-]+$/.test(v) && digits >= 10 && digits <= 15;
        },
        { message: "Enter a valid number, e.g. +92 300 0000000" },
      ),
    leads: z.string().refine((v) => LEAD_COUNTS.includes(v), {
      message: "Select how many leads you have",
    }),
    message: z
      .string()
      .trim()
      .min(10, "Tell us a bit more (at least 10 characters)"),
    file: fileSchema,
  });

  type Lead = z.infer<typeof leadSchema>;

  // ---------- whatsapp helpers ----------
  const buildMessage = (l: Lead): string =>
    [
      "Hi, I'd like to get started.",
      "",
      `Name: ${l.name}`,
      `Business: ${l.business}`,
      `WhatsApp: ${l.phone}`,
      `Leads: ${l.leads} rows`,
      "",
      `Message: ${l.message}`,
      "",
      `File: ${l.file.name}`,
      "I'll attach it in this chat.",
    ].join("\n");

  const buildWhatsappUrl = (number: string, text: string): string =>
    `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

  // ---------- state ----------
  const INPUT_CLASS =
    "w-full appearance-none rounded border border-white/20 bg-page pl-10.5 pr-4 py-4 font-sans text-body text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-white/45 focus:border-bronze-dim focus:ring-3 focus:ring-bronze/15";

  let file = $state<File | null>(null);
  let errors = $state<Record<string, string>>({});
  let dragging = $state(false);
  let fileInput: HTMLInputElement;

  const formatSize = (bytes: number): string =>
    bytes >= 1024 * 1024
      ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
      : `${Math.max(1, Math.round(bytes / 1024))} KB`;

  const pickFile = (list: FileList | null | undefined): void => {
    if (!list || list.length === 0) return;

    if (list.length > 1) {
      errors.file = "One file only. Zip multiple files into a single .zip";
      fileInput.value = "";
      return;
    }

    const candidate = list[0];
    const check = fileSchema.safeParse(candidate);
    if (!check.success) {
      errors.file = check.error.issues[0].message;
      fileInput.value = "";
      return;
    }

    file = candidate;
    delete errors.file;
  };

  const removeFile = (): void => {
    file = null;
    if (fileInput) fileInput.value = "";
  };

  const onDrop = (event: DragEvent): void => {
    event.preventDefault();
    dragging = false;
    pickFile(event.dataTransfer?.files);
  };

  const clearError = (event: Event): void => {
    const name = (event.target as HTMLElement).getAttribute("name");
    if (name) delete errors[name];
  };

  const submit = (event: SubmitEvent): void => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement)) return;

    const data = new FormData(form);
    const read = (key: string): string => String(data.get(key) ?? "");

    const result = leadSchema.safeParse({
      name: read("name"),
      business: read("business"),
      phone: read("phone"),
      leads: read("leads"),
      message: read("message"),
      file,
    });

    if (!result.success) {
      const next: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0]);
        if (!next[key]) next[key] = issue.message;
      }
      errors = next;
      form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }

    errors = {};
    window.open(
      buildWhatsappUrl(WHATSAPP_NUMBER, buildMessage(result.data)),
      "_blank",
      "noopener",
    );
  };
</script>

<div class="relative">
  <form
    class="relative z-10 grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2"
    onsubmit={submit}
    oninput={clearError}
    novalidate
  >
    {#each FIELDS as field (field.name)}
      {@const Icon = field.icon}
      <div class="min-w-0 {field.half ? '' : 'sm:col-span-2'}">
        <label
          for={field.name}
          class="mb-2 block text-micro font-medium tracking-widest text-white/70 uppercase"
        >
          {field.label}
        </label>

        {#if field.kind === "textarea"}
          <div class="relative">
            <Icon
              class="pointer-events-none absolute left-3.5 top-3.75 size-4 text-white/50"
              aria-hidden="true"
            />
            <textarea
              id={field.name}
              name={field.name}
              rows="3"
              placeholder={field.placeholder}
              aria-invalid={errors[field.name] ? "true" : undefined}
              class="{INPUT_CLASS} min-h-20 resize-y leading-[1.6] {errors[
                field.name
              ]
                ? 'border-red-400'
                : ''}"></textarea>
          </div>
        {:else if field.kind === "select"}
          <div class="relative">
            <Icon
              class="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-white/50"
              aria-hidden="true"
            />
            <select
              id={field.name}
              name={field.name}
              aria-invalid={errors[field.name] ? "true" : undefined}
              class="{INPUT_CLASS} cursor-pointer pr-10 {errors[field.name]
                ? 'border-red-400'
                : ''}"
            >
              <option value="">{field.placeholder}</option>
              {#each field.options ?? [] as option}
                <option value={option}>{option} rows</option>
              {/each}
            </select>
            <ChevronDown
              class="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-white/60"
              aria-hidden="true"
            />
          </div>
        {:else if field.kind === "file"}
          {#if !file}
            <label
              for={field.name}
              ondragover={(e) => {
                e.preventDefault();
                dragging = true;
              }}
              ondragleave={() => (dragging = false)}
              ondrop={onDrop}
              class="flex cursor-pointer flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded border border-dashed px-4 py-3.5 transition-[border-color,background-color] duration-200 {dragging
                ? 'border-bronze bg-white/[0.06]'
                : 'border-white/25 bg-page hover:border-white/40 hover:bg-white/[0.03]'} {errors.file
                ? 'border-red-400'
                : ''}"
            >
              <span
                class="inline-flex items-center gap-2.5 text-body font-medium text-ink"
              >
                <Icon class="size-4 text-white/65" aria-hidden="true" />
                Choose file
              </span>
              <span class="text-small text-white/60">
                or drop · 1 file · {ALLOWED_EXTENSIONS.join(" ")} · max {MAX_FILE_MB}MB
              </span>
            </label>
          {:else}
            <div
              class="flex items-center justify-between gap-3 rounded border border-white/20 bg-page px-4 py-3.5 text-small"
            >
              <span class="inline-flex min-w-0 items-center gap-2.5">
                <FileSpreadsheet
                  class="size-4 shrink-0 text-white/65"
                  aria-hidden="true"
                />
                <span class="truncate text-body text-ink">{file.name}</span>
              </span>
              <span class="flex shrink-0 items-center gap-3 text-white/65">
                {formatSize(file.size)}
                <button
                  type="button"
                  class="cursor-pointer transition-colors duration-200 hover:text-ink"
                  aria-label="Remove {file.name}"
                  onclick={removeFile}
                >
                  <X class="size-4" aria-hidden="true" />
                </button>
              </span>
            </div>
          {/if}

          <input
            id={field.name}
            name={field.name}
            bind:this={fileInput}
            type="file"
            accept={ALLOWED_EXTENSIONS.join(",")}
            class="sr-only"
            aria-invalid={errors.file ? "true" : undefined}
            onchange={(e) => pickFile(e.currentTarget.files)}
          />
        {:else}
          <div class="relative">
            <Icon
              class="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-white/50"
              aria-hidden="true"
            />
            <input
              id={field.name}
              name={field.name}
              type={field.kind}
              placeholder={field.placeholder}
              aria-invalid={errors[field.name] ? "true" : undefined}
              class="{INPUT_CLASS} {errors[field.name] ? 'border-red-400' : ''}"
            />
          </div>
        {/if}

        {#if errors[field.name]}
          <p class="mt-1.5 text-small text-red-400" role="alert">
            {errors[field.name]}
          </p>
        {/if}
      </div>
    {/each}

    <div class="mt-3 w-full sm:col-span-2">
      <button
        type="submit"
        class="group relative mt-4 inline-flex w-full max-w-100 cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded border border-white/15 bg-stone-900 px-8 py-5 text-button font-bold tracking-[0.03em] text-white shadow-[0_8px_24px_-6px_rgba(0,0,0,0.6)] transition-[transform,background-color,color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black hover:shadow-[0_14px_30px_-8px_rgba(255,255,255,0.22)] active:translate-y-0 active:scale-[0.985] active:duration-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none motion-reduce:hover:translate-y-0 disabled:pointer-events-none disabled:opacity-50"
      >
        <Send
          class="size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
        <span>Send on WhatsApp</span>
      </button>
    </div>
  </form>
</div>
