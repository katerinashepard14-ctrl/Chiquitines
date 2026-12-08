import React from 'react';
import { motion, useReducedMotion, TargetAndTransition } from 'motion/react';

type Props = {
  src: string;
  /** Desde qué distancia entra: negativo desde la izquierda, positivo desde la derecha. */
  from: number;
  /** Gesto al pasar el mouse; por defecto, un saltito. */
  hover?: TargetAndTransition;
  className?: string;
};

/** Ilustración de la marca: entra desde su lado al aparecer en pantalla y reacciona al mouse. */
export default function BrandCharacter({ src, from, hover = { y: -10 }, className = '' }: Props) {
  const still = useReducedMotion();
  return (
    <motion.img
      src={src}
      alt=""
      aria-hidden="true"
      initial={still ? false : { opacity: 0, x: from }}
      whileInView={{ opacity: 1, x: 0 }}
      whileHover={still ? undefined : hover}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ type: 'spring', stiffness: 120, damping: 14 }}
      className={`h-auto ${className}`}
    />
  );
}
