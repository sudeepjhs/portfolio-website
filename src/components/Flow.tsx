"use client"

import { Box, Flex, Text } from "@chakra-ui/react"
import { useInView } from "framer-motion"
import { useRef } from "react"

/** Project steps as a diagram; a signal runs through it while it is on screen. */
export const Flow = ({ steps }: { steps: string[] }) => {
  const ref = useRef<HTMLDivElement>(null)
  const running = useInView(ref, { amount: 0.6 })

  return (
    <Box ref={ref} className="flow" data-running={running || undefined}>
      <Flex as="ol" listStyleType="none" direction={{ base: "column", md: "row" }} w="full" aria-label="How it works">
        {steps.map((step, idx) => (
          <Flex
            as="li"
            key={step}
            direction={{ base: "column", md: "row" }}
            align="center"
            flex={{ md: idx === 0 ? "0 1 auto" : "1 1 auto" }}
            style={{ "--step": idx } as React.CSSProperties}
          >
            {idx > 0 && (
              <Box
                aria-hidden
                className="flow-line"
                bg="whiteAlpha.500"
                w={{ base: "1px", md: "auto" }}
                h={{ base: 5, md: "1px" }}
                minW={{ md: 4 }}
                flex={{ md: 1 }}
              />
            )}
            <Text
              className="flow-step"
              w={{ base: "full", md: "auto" }}
              px={4}
              py={3}
              textAlign="center"
              fontSize="sm"
              fontWeight="medium"
              bg="background.subtle"
              border="1px solid"
              borderColor="whiteAlpha.300"
              borderRadius="md"
            >
              {step}
            </Text>
          </Flex>
        ))}
      </Flex>
    </Box>
  )
}
