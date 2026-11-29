import { Link } from 'react-router-dom';
import { ROUTES } from '../../../shared/constants/routes';
import { SingleWave } from './RegistrationIcons';

export function RegistrationClosed() {
  return (
    <section aria-labelledby="registration-closed-title" className="relative overflow-hidden rounded-2xl border border-[#263261] bg-[#0a0f26] px-6 py-10 shadow-2xl sm:rounded-[28px] sm:px-12 sm:py-14">
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-[#652ce6]/25 blur-3xl" />
      <div className="relative">
        <SingleWave className="mb-5 h-3 w-12 text-[#cbfb45]" />
        <h1 id="registration-closed-title" className="text-balance text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
          Inscripciones <span className="text-[#cbfb45]">cerradas</span>
        </h1>
        <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-[#b6c2e3] sm:text-base">
          El plazo de inscripción al Innovathon Mollendo 2026 ha terminado.
        </p>
        <Link to={ROUTES.home} className="mt-8 inline-flex min-h-11 items-center rounded-xl bg-[#cbfb45] px-5 py-2.5 text-sm font-bold text-[#070a18] transition-colors hover:bg-[#ddff80] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cbfb45]">
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}
