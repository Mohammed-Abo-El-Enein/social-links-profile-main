import React from 'react'

type Props = {
  txt: string
  cn?: string
}

export default function P({ txt, cn }: Props) {
  return (
  <p className={`text-white mt-4 font-normal text-sm font-[Inter] ${cn}`}>{txt}</p>

  )
}