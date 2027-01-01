"use client"

import { Box, Text } from "@chakra-ui/react"
import { useEffect, useState } from "react"

const roles = ["Full-stack developer", "OutSystems developer"]
const HOLD_MS = 6000

export const RoleTyper = () => {
  const [{ index, length, deleting }, setState] = useState({ index: 0, length: roles[0].length, deleting: false })
  const role = roles[index]

  useEffect(() => {
    const next = (index + 1) % roles.length
    const holding = !deleting && length === role.length

    const timeout = setTimeout(() => {
      if (holding && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setState({ index: next, length: roles[next].length, deleting: false })
      } else if (holding) {
        setState({ index, length: length - 1, deleting: true })
      } else if (deleting && length === 0) {
        setState({ index: next, length: 1, deleting: false })
      } else {
        setState({ index, length: length + (deleting ? -1 : 1), deleting })
      }
    }, holding ? HOLD_MS : deleting ? 35 : 70)

    return () => clearTimeout(timeout)
  }, [index, length, deleting, role])

  return (
    <Text mt={{ base: 8, md: 10 }} fontSize={{ base: "2xl", md: "4xl" }} fontWeight="semibold" lineHeight="1.35">
      <Box as="span" srOnly>{roles.join(" and ")}</Box>
      <Box as="span" aria-hidden>
        {role.slice(0, length)}
        <Box as="span" className="typing-cursor" display="inline-block" w="3px" h="1em" ml={1} bg="brand" verticalAlign="-0.12em" />
      </Box>
    </Text>
  )
}
