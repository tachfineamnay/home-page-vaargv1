'use client';

import { useState } from 'react';
import { Button } from '../primitives/Button';
import { AtelierChoiceControl, AtelierInput } from '../primitives/Input';
import { AtelierSuccessState } from '../primitives/States';
import { cn } from '../utils/cn';

export interface NewsletterConsentPreferences {
  archivesAndEditions: boolean;
  parisInvitations: boolean;
  privateAdvisory: boolean;
}

export interface NewsletterConsentCardProps {
  onSubscribe: (email: string, preferences: NewsletterConsentPreferences) => {
    valid: boolean;
    error?: string;
  };
  onNotify?: (message: string) => void;
  className?: string;
}

export function NewsletterConsentCard({
  onSubscribe,
  onNotify,
  className,
}: NewsletterConsentCardProps) {
  const [email, setEmail] = useState('');
  const [preferences, setPreferences] = useState<NewsletterConsentPreferences>({
    archivesAndEditions: true,
    parisInvitations: false,
    privateAdvisory: true,
  });
  const [error, setError] = useState<string | undefined>(undefined);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onSubscribe(email, preferences);
    if (!res.valid) {
      setError(res.error);
      return;
    }
    setError(undefined);
    const clean = email.trim();
    setSubscribedEmail(clean);
    onNotify?.(`Préférences enregistrées pour ${clean}`);
  };

  return (
    <section
      id="lettres-atelier"
      aria-labelledby="newsletter-heading"
      className={cn(
        'rounded-xl bg-light-surface-container-low border border-light-outline-variant p-6 lg:p-gutter-xl',
        className
      )}
    >
      {subscribedEmail ? (
        <AtelierSuccessState
          eyebrow="Correspondance de la Maison · Paris"
          title="Vos préférences sont enregistrées"
          description={`Les Lettres de l'Atelier seront adressées à ${subscribedEmail} uniquement selon vos choix de consentement. Vous pouvez modifier ou révoquer cet accord à tout moment.`}
          actionLabel="Modifier mes préférences"
          onAction={() => setSubscribedEmail(null)}
        />
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-12 gap-gutter-lg items-start">
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-3">
            <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
              Correspondance Privée · Sans sollicitation
            </span>
            <h2
              id="newsletter-heading"
              className="font-display text-display-md font-semibold text-espresso text-balance"
            >
              Les Lettres de l&apos;Atelier
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Recevez avec mesure nos ouvertures de coffres numérotés, invitations rue Saint-Honoré
              et notes d’entretien horloger. Consentement granulaire explicite.
            </p>
            <p className="font-mono text-mono-sm text-light-on-surface-variant">
              Démonstration locale · aucune donnée transmise à un tiers.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-7 flex flex-col gap-4">
            <AtelierInput
              id="newsletter-email-input"
              type="email"
              label="Votre adresse électronique"
              placeholder="prenom.nom@exemple.fr"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(undefined);
              }}
              error={error}
            />

            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-espresso uppercase tracking-wider">
                Préférences de consentement
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <AtelierChoiceControl
                  type="checkbox"
                  compact
                  checked={preferences.archivesAndEditions}
                  onChange={(checked) =>
                    setPreferences((prev) => ({ ...prev, archivesAndEditions: checked }))
                  }
                  label="Archives & séries"
                  sublabel="1 lettre / mois"
                />
                <AtelierChoiceControl
                  type="checkbox"
                  compact
                  checked={preferences.parisInvitations}
                  onChange={(checked) =>
                    setPreferences((prev) => ({ ...prev, parisInvitations: checked }))
                  }
                  label="Salons à Paris"
                  sublabel="Avant-premières"
                />
                <AtelierChoiceControl
                  type="checkbox"
                  compact
                  checked={preferences.privateAdvisory}
                  onChange={(checked) =>
                    setPreferences((prev) => ({ ...prev, privateAdvisory: checked }))
                  }
                  label="Gravure & soin"
                  sublabel="Conseils d’atelier"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="font-body text-body-md text-light-on-surface-variant">
                Désinscription en un clic · Aucune cession commerciale.
              </span>
              <Button id="newsletter-submit" type="submit" variant="primary" size="md">
                Confirmer mes choix
              </Button>
            </div>
          </div>
        </form>
      )}
    </section>
  );
}
