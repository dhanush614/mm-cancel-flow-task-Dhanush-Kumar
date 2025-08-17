'use client';

import { useEffect, useMemo, useReducer, useRef } from 'react';

export type StepId =
  | 'GATE_START'
  | 'YES_1_CONGRATS_SOURCE'
  | 'YES_2_FEEDBACK'
  | 'YES_3_VISA'
  | 'COMPLETE'
  | 'NO_BRANCH_TODO';

export type YesNo = 'yes' | 'no' | null;

export type FlowState = {
  isOpen: boolean;
  current: StepId;

  foundJob: YesNo;           // Gate
  jobFoundViaMM: YesNo;      // Step 1
  freeFeedback: string;      // Step 2
  visaHelp: YesNo;           // Step 3
  visaType: string;          // Step 3 (conditional)

  isSubmitting: boolean;
  error: string | null;

  startedAt?: number;
  completedAt?: number;

  rolesApplied: string | null;       // e.g. '0', '1-5', '6-20', '20+'
  companiesEmailed: string | null;   // same buckets
  interviews: string | null;         // '0', '1-2', '3-5', '5+'
};

type Action =
  | { type: 'OPEN' }
  | { type: 'CLOSE' }
  | { type: 'BACK' }
  | { type: 'NEXT' }
  | { type: 'SET_FOUND_JOB'; value: YesNo }
  | { type: 'SET_JOB_FOUND_VIA_MM'; value: YesNo }
  | { type: 'SET_FREE_FEEDBACK'; value: string }
  | { type: 'SET_VISA_HELP'; value: YesNo }
  | { type: 'SET_VISA_TYPE'; value: string }
  | { type: 'SET_ERROR'; value: string | null }
  | { type: 'SET_SUBMITTING'; value: boolean }
  | { type: 'RESET' }
  | { type: 'SET_ROLES_APPLIED'; value: string }
  | { type: 'SET_COMPANIES_EMAILED'; value: string }
  | { type: 'SET_INTERVIEWS'; value: string };

export const initialFlowState: FlowState = {
  isOpen: false,
  current: 'GATE_START',
  foundJob: null,
  jobFoundViaMM: null,
  freeFeedback: '',
  visaHelp: null,
  visaType: '',
  isSubmitting: false,
  error: null,
  rolesApplied: null,
  companiesEmailed: null,
  interviews: null,
};

function reducer(state: FlowState, action: Action): FlowState {
  switch (action.type) {
    case 'OPEN':
      return { ...initialFlowState, isOpen: true, startedAt: Date.now() };
    case 'CLOSE':
      return { ...state, isOpen: false };
    case 'RESET':
      return initialFlowState;

    case 'SET_ROLES_APPLIED':
  return { ...state, rolesApplied: action.value };
case 'SET_COMPANIES_EMAILED':
  return { ...state, companiesEmailed: action.value };
case 'SET_INTERVIEWS':
  return { ...state, interviews: action.value };
      case 'SET_FOUND_JOB':
      return { ...state, foundJob: action.value };
    case 'SET_JOB_FOUND_VIA_MM':
      return { ...state, jobFoundViaMM: action.value };
    case 'SET_FREE_FEEDBACK':
      return { ...state, freeFeedback: action.value.slice(0, 500) };
    case 'SET_VISA_HELP':
      return { ...state, visaHelp: action.value, error: null };
    case 'SET_VISA_TYPE':
      return { ...state, visaType: action.value.slice(0, 80) };
    case 'SET_ERROR':
      return { ...state, error: action.value };
    case 'SET_SUBMITTING':
      return { ...state, isSubmitting: action.value };

    case 'BACK': {
      if (state.current === 'YES_1_CONGRATS_SOURCE') return { ...state, current: 'GATE_START', error: null };
      if (state.current === 'YES_2_FEEDBACK') return { ...state, current: 'YES_1_CONGRATS_SOURCE', error: null };
      if (state.current === 'YES_3_VISA') return { ...state, current: 'YES_2_FEEDBACK', error: null };
      if (state.current === 'COMPLETE') return { ...state, current: 'YES_3_VISA', error: null };
      return state;
    }

    case 'NEXT': {
      if (state.current === 'GATE_START') {
        if (state.foundJob === null) return { ...state, error: 'Please select an option.' };
        if (state.foundJob === 'yes') return { ...state, current: 'YES_1_CONGRATS_SOURCE', error: null };
        return { ...state, current: 'NO_BRANCH_TODO', error: null };
      }
      if (state.current === 'YES_1_CONGRATS_SOURCE') {
  if (
    state.jobFoundViaMM === null ||
    state.rolesApplied === null ||
    state.companiesEmailed === null ||
    state.interviews === null
  ) {
    return { ...state, error: 'Please answer all the questions to continue.' };
  }
  return { ...state, current: 'YES_2_FEEDBACK', error: null };
}
      if (state.current === 'YES_2_FEEDBACK') return { ...state, current: 'YES_3_VISA', error: null };
      if (state.current === 'YES_3_VISA') {
        if (state.visaHelp === null) return { ...state, error: 'Please select an option.' };
        if (state.visaHelp === 'yes' && state.visaType.trim().length === 0)
          return { ...state, error: 'Please tell us which visa you’ll be applying for.' };
        return { ...state, current: 'COMPLETE', error: null, completedAt: Date.now() };
      }
      return state;
    }

    default:
      return state;
  }
}

export function useCancelFlow() {
  const [state, dispatch] = useReducer(reducer, initialFlowState);

  const saveStep = async () => {
    dispatch({ type: 'SET_SUBMITTING', value: true });
    try {
      // TODO: Supabase upsert partial
      await new Promise((r) => setTimeout(r, 200));
      dispatch({ type: 'SET_SUBMITTING', value: false });
      dispatch({ type: 'NEXT' });
    } catch {
      dispatch({ type: 'SET_SUBMITTING', value: false });
      dispatch({ type: 'SET_ERROR', value: 'We couldn’t save that. Please try again.' });
    }
  };

  const finishFlow = async (userId: string) => {
    dispatch({ type: 'SET_SUBMITTING', value: true });
    try {
      // TODO: Supabase finalize
      await new Promise((r) => setTimeout(r, 250));
      dispatch({ type: 'SET_SUBMITTING', value: false });
      dispatch({ type: 'CLOSE' });
      console.log('Cancellation processed (YES flow). Payload:', {
        userId,
        foundJob: true,
        jobFoundViaMM: state.jobFoundViaMM,
        freeFeedback: state.freeFeedback,
        visaHelp: state.visaHelp,
        visaType: state.visaType,
        startedAt: state.startedAt,
        completedAt: state.completedAt ?? Date.now(),
      });
    } catch {
      dispatch({ type: 'SET_SUBMITTING', value: false });
      dispatch({ type: 'SET_ERROR', value: 'Something went wrong finishing up. Please try again.' });
    }
  };

  const stepMeta = useMemo(() => {
    const total = state.foundJob === 'yes' ? 3 : 0;
    const index =
      state.current === 'YES_1_CONGRATS_SOURCE' ? 1 :
      state.current === 'YES_2_FEEDBACK' ? 2 :
      state.current === 'YES_3_VISA' ? 3 : 0;
    return { index, total };
  }, [state.current, state.foundJob]);

  const foundViaCopy = useMemo(() => {
    if (state.jobFoundViaMM === 'yes') {
      return {
        header: "We helped you land the job, now let's help you secure your visa.",
        prompt: 'Would you like help with your visa?',
        yesTextboxLabel: 'What visa will you be applying for?',
        noTextboxLabel: 'Which visa would you like to apply for? We can connect you with a trusted recruiter.',
      };
    }
    return {
      header: "You landed the job! That’s what we live for.",
      prompt: 'Would you like help with your visa?',
      yesTextboxLabel: 'What visa will you be applying for?',
      noTextboxLabel: 'Which visa would you like to apply for? We can connect you with one of our trusted recruiters.',
    };
  }, [state.jobFoundViaMM]);

  return { state, dispatch, saveStep, finishFlow, stepMeta, foundViaCopy };
}

export function useFocusTrap(active: boolean) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!active || !ref.current) return;
    const container = ref.current;
    const focusable = container.querySelectorAll<HTMLElement>(
      'button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          (last ?? first)?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          (first ?? last)?.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    first?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [active]);

  return ref;
}
