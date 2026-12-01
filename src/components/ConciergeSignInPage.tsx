'use client';

import { FormEvent, useState } from 'react';
import { IMAGES } from '../data/atelierCatalog';
import {
  AtelierBadge,
  AtelierBreadcrumb,
  AtelierImage,
  AtelierInput,
  AtelierLoadingState,
  AtelierUnavailableState,
  Button,
} from '../design-system';
import {
  DEMO_MEMBER_PROFILE,
  validateSignInEmail,
  validateVerificationCode,
} from '../utils/conciergeEngine';

interface ConciergeSignInPageProps {
  onAuthenticated: (email: string) => void;
  onBackToAtelier: () => void;
  onNotify?: (msg: string) => void;
}

export function ConciergeSignInPage({
  onAuthenticated,
  onBackToAtelier,
  onNotify,
}: ConciergeSignInPageProps) {
  const [step, setStep] = useState<'email' | 'code' | 'loading'>('email');
  const [email, setEmail] = useState(DEMO_MEMBER_PROFILE.email);
  const [emailError, setEmailError] = useState<string | undefined>();
  const [code, setCode] = useState('1925');
  const [codeError, setCodeError] = useState<string | undefined>();
  const [showSsoUnavailable, setShowSsoUnavailable] = useState(false);

  const handleSubmitEmail = (e: FormEvent) => {
    e.preventDefault();
    const check = validateSignInEmail(email);
    if (!check.valid) {
      setEmailError(check.error);
      return;
    }
    setEmailError(undefined);
    setStep('code');
    onNotify?.(`Code confidentiel envoyé à ${email.trim()} (démo : 1925)`);
  };

  const handleSubmitCode = (e: FormEvent) => {
    e.preventDefault();
    const check = validateVerificationCode(code);
    if (!check.valid) {
      setCodeError(check.error);
      return;
    }
    setCodeError(undefined);
    setStep('loading');
    window.setTimeout(() => {
      onAuthenticated(email.trim());
    }, 450);
  };

  const handleInstantDemo = () => {
    setEmailError(undefined);
    setCodeError(undefined);
    setStep('loading');
    window.setTimeout(() => {
      onAuthenticated(DEMO_MEMBER_PROFILE.email);
    }, 350);
  };

  return (
    <main
      id="concierge-signin-top"
      className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-gutter-xl pt-6 lg:pt-gutter-xl pb-24 flex flex-col gap-8"
    >
      <AtelierBreadcrumb
        items={[
          { label: "Tout l'atelier", onClick: onBackToAtelier },
          { label: 'Espace Privé & Conciergerie' },
        ]}
      />

      <section
        aria-label="Connexion à votre conciergerie privée"
        className="grid grid-cols-12 gap-gutter-xl items-stretch"
      >
        {/* Left: Parisian Espresso Chiaroscuro Invitation */}
        <div className="col-span-12 lg:col-span-6 relative rounded-xl overflow-hidden bg-espresso text-ivory min-h-[340px] flex flex-col justify-between p-gutter-xl">
          <AtelierImage
            src={IMAGES.maisonParis}
            alt="Salon privé Roaring 20s Paris"
            fallbackLabel="Cercle Saint-Honoré · Paris"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="relative flex items-center justify-between gap-2">
            <AtelierBadge variant="champagne-dark" mono>
              Cercle Saint-Honoré
            </AtelierBadge>
            <span className="font-mono text-mono-sm text-ivory/80">Accès Démonstration</span>
          </div>

          <div className="relative flex flex-col gap-3 my-8">
            <span className="font-label text-label-md text-champagne uppercase tracking-widest">
              Conciergerie Digitale
            </span>
            <h1 className="font-display text-[32px] leading-[38px] sm:text-display-lg font-bold text-ivory text-balance">
              Votre salon privé, <em className="italic text-champagne font-semibold">à toute heure.</em>
            </h1>
            <p className="font-body text-body-lg text-ivory/85 text-pretty max-w-md">
              Retrouvez l’avancement de vos gravures à l’établi, vos monogrammes favoris, la
              mémoire de votre Personal Shopper et vos certificats de maison.
            </p>
          </div>

          <div className="relative grid grid-cols-3 gap-3 pt-4 border-t border-ivory/15">
            <div>
              <span className="font-mono text-mono-sm text-champagne block">Suivi 48h</span>
              <span className="font-body text-body-md text-ivory/80">Atelier Paris</span>
            </div>
            <div>
              <span className="font-mono text-mono-sm text-champagne block">Mémoire IA</span>
              <span className="font-body text-body-md text-ivory/80">Modifiable</span>
            </div>
            <div>
              <span className="font-mono text-mono-sm text-champagne block">Archives</span>
              <span className="font-body text-body-md text-ivory/80">Export JSON</span>
            </div>
          </div>
        </div>

        {/* Right: Liquid Glass Sign-In Form */}
        <div className="col-span-12 lg:col-span-6 rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-xl flex flex-col justify-between gap-6">
          {step === 'loading' ? (
            <div className="my-auto py-8 flex flex-col gap-4">
              <AtelierLoadingState
                label="Ouverture de votre dossier Saint-Honoré et synchronisation du Shopper…"
                rows={3}
              />
            </div>
          ) : step === 'email' ? (
            <form onSubmit={handleSubmitEmail} noValidate className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                  Étape 1 · Identification
                </span>
                <h2 className="font-display text-display-md font-semibold text-espresso">
                  Accéder à votre Espace Privé
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Saisissez votre adresse de membre pour recevoir un code confidentiel éphémère, ou
                  entrez directement dans le dossier de démonstration.
                </p>
              </div>

              <AtelierInput
                id="concierge-signin-email"
                type="email"
                label="Adresse électronique de membre"
                leadingIcon="mail_outline"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError(undefined);
                }}
                error={emailError}
                hint="Dossier de démonstration pré-renseigné · aucune donnée réelle requise"
              />

              <div className="flex flex-col gap-2.5">
                <Button id="concierge-send-code" type="submit" variant="primary" size="lg" fullWidth>
                  Recevoir le code confidentiel
                </Button>
                <Button
                  id="concierge-demo-instant"
                  type="button"
                  variant="champagne"
                  size="md"
                  fullWidth
                  onClick={handleInstantDemo}
                >
                  Accès direct au dossier démo (Henri de Montfort)
                </Button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmitCode} noValidate className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                  Étape 2 · Vérification
                </span>
                <h2 className="font-display text-display-md font-semibold text-espresso">
                  Confirmez votre code d&apos;entrée
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Code simulé adressé à <strong className="text-espresso">{email}</strong>. Code de
                  démonstration : <span className="font-mono text-espresso">1925</span>.
                </p>
              </div>

              <AtelierInput
                id="concierge-signin-code"
                type="text"
                inputMode="numeric"
                maxLength={6}
                label="Code à 4 chiffres"
                leadingIcon="key"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  if (codeError) setCodeError(undefined);
                }}
                error={codeError}
              />

              <div className="flex flex-wrap items-center gap-2.5">
                <Button id="concierge-verify-submit" type="submit" variant="primary" size="lg">
                  Entrer dans ma conciergerie
                </Button>
                <Button type="button" variant="secondary" size="md" onClick={() => setStep('email')}>
                  Modifier l&apos;adresse
                </Button>
              </div>
            </form>
          )}

          <div className="flex flex-col gap-3 pt-4 border-t border-light-outline-variant">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Autres modes de reconnaissance
              </span>
              <button
                type="button"
                onClick={() => setShowSsoUnavailable((prev) => !prev)}
                className="font-label text-label-md text-espresso underline decoration-champagne underline-offset-4 cursor-pointer"
              >
                Passkey &amp; Clé d&apos;appareil
              </button>
            </div>

            {showSsoUnavailable && (
              <AtelierUnavailableState
                editionLabel="Authentification externe"
                title="Passkey et fédération d’identité désactivées en démonstration"
                description="Cette vitrine fonctionne sans serveur d’authentification tiers. Utilisez le code simulé (1925) ou l’accès direct au dossier Henri de Montfort."
                actionLabel="Ouvrir le dossier démo"
                onAction={handleInstantDemo}
              />
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
