"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Loader2, Send } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Reveal } from "@/components/motion/reveal";
import { profile, socials, whatsappLink } from "@/data/portfolio";

type FormState = { name: string; email: string; message: string };
type FormErrors = Partial<Record<keyof FormState, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) errors.name = "Informe seu nome.";
  if (!EMAIL_RE.test(values.email.trim())) errors.email = "Informe um e-mail válido.";
  if (values.message.trim().length < 10)
    errors.message = "A mensagem deve ter pelo menos 10 caracteres.";
  return errors;
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("E-mail copiado!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Não foi possível copiar o e-mail.");
    }
  };

  return (
    <div className="group flex items-center gap-3">
      <a
        href={`mailto:${profile.email}`}
        className="min-w-0 break-all font-heading text-2xl font-semibold text-[#F1F5F9] underline decoration-white/20 decoration-1 underline-offset-8 transition-colors hover:text-[#00E5FF] hover:decoration-[#00E5FF] sm:text-3xl xl:text-4xl"
      >
        {profile.email}
      </a>
      <Button
        variant="outline"
        size="icon"
        onClick={copy}
        aria-label="Copiar e-mail"
        className="shrink-0"
      >
        {copied ? <Check className="text-emerald-400" /> : <Copy />}
      </Button>
    </div>
  );
}

export function Contact() {
  const [values, setValues] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  const channels = [whatsappLink, ...socials.filter((s) => s.label !== "E-mail")];

  const onChange =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [field]: e.target.value }));
      if (errors[field]) setErrors((err) => ({ ...err, [field]: undefined }));
    };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      toast.error("Verifique os campos destacados.");
      return;
    }

    setLoading(true);
    // TODO: integrar com API de envio (ex: Resend, Formspree ou rota /api/contact)
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setValues({ name: "", email: "", message: "" });
    toast.success("Mensagem enviada!", {
      description: "Obrigado pelo contato. Retornarei em breve.",
    });
  };

  return (
    <section id="contato" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative grid gap-12 overflow-hidden rounded-[2rem] border border-white/10 bg-[#05021a] p-6 sm:p-10 lg:grid-cols-12 lg:p-14">

            {/* Esquerda: chamada + canais */}
            <div className="relative flex min-w-0 flex-col lg:col-span-6">
              <p className="font-mono text-sm text-[#00E5FF]">Contato</p>
              <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl">
                Vamos conversar
              </h2>
              <p className="mt-4 max-w-md text-muted-foreground">
                Tem um projeto, uma vaga ou só uma dúvida? Pode me chamar no e-mail,
                no WhatsApp ou pelo formulário.
              </p>

              <div className="mt-10">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  e-mail
                </p>
                <CopyEmail />
              </div>

              <ul className="mt-auto grid gap-2 pt-10 sm:grid-cols-3">
                {channels.map(({ label, href, icon: Icon, handle }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${label}: ${handle ?? ""}`}
                      className="group flex h-full flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all hover:-translate-y-0.5 hover:border-[#00E5FF]/30"
                    >
                      <span className="flex items-center justify-between">
                        <Icon className="size-5 text-[#00E5FF]" aria-hidden />
                        <ArrowUpRight
                          className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#00E5FF]"
                          aria-hidden
                        />
                      </span>
                      <span>
                        <span className="block text-xs text-muted-foreground">{label}</span>
                        <span className="block truncate text-sm font-medium text-foreground">
                          {handle}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direita: formulário */}
            <form
              onSubmit={onSubmit}
              noValidate
              className="relative grid gap-5 rounded-3xl border border-white/10 bg-[#030014]/60 p-6 backdrop-blur-xl sm:p-8 lg:col-span-6"
            >
              <p className="font-mono text-xs text-muted-foreground">
                Ou deixe uma mensagem aqui
              </p>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="name">Nome</Label>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    placeholder="Seu nome"
                    value={values.name}
                    onChange={onChange("name")}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="text-xs text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="email">E-mail</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="voce@exemplo.com"
                    value={values.email}
                    onChange={onChange("email")}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="text-xs text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="message">Mensagem</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Conte um pouco sobre seu projeto..."
                  value={values.message}
                  onChange={onChange("message")}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className="min-h-40"
                />
                {errors.message && (
                  <p id="message-error" className="text-xs text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <Button type="submit" size="lg" disabled={loading} className="w-full">
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" /> Enviando...
                  </>
                ) : (
                  <>
                    <Send /> Enviar mensagem
                  </>
                )}
              </Button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
