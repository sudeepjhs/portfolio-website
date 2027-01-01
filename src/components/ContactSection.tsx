"use client"

import { Box, Container, VStack, Heading, Text, SimpleGrid, Button, Input, Link, Textarea } from "@chakra-ui/react"
import { portfolioData } from "@/data/portfolio"

const openEmail = (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault()
  const form = new FormData(event.currentTarget)
  const subject = encodeURIComponent(`Message from ${form.get("name")}`)
  const body = encodeURIComponent(String(form.get("message")))
  window.location.href = `mailto:${portfolioData.email}?subject=${subject}&body=${body}`
}

export const ContactSection = () => {
  return (
    <Box py="32" position="relative" bg="black" id="contact">
      <Container maxW="7xl">
        <SimpleGrid columns={{ base: 1, lg: 2 }} gap={20}>
          <VStack align="flex-start" gap={8}>
            <VStack align="flex-start" gap={4}>
              <Text
                fontSize="sm"
                fontWeight="bold"
                color="brand"
                fontFamily="mono"
                letterSpacing="widest"
              >
                / READY TO COMMENCE?
              </Text>
              <Heading as="h2" size="4xl" fontWeight="black" letterSpacing="tighter">
                LET'S BUILD <br />
                <Text as="span" color="brand">TOGETHER</Text>
              </Heading>
            </VStack>
            <Text fontSize="lg" color="foreground.muted" lineHeight="tall">
              Whether you have a specific project in mind or just want to explore the possibilities of futuristic digital architecture, I'm ready to connect.
            </Text>

            <VStack align="flex-start" gap={2} pt={4}>
              <Text fontSize="sm" color="foreground.muted">Email</Text>
              <Link href={`mailto:${portfolioData.email}`} fontSize={{ base: "lg", md: "xl" }} fontWeight="bold" color="white">
                {portfolioData.email}
              </Link>
            </VStack>
          </VStack>

          <Box
            p={8}
            bg="whiteAlpha.50"
            borderRadius="xl"
            border="1px solid"
            borderColor="whiteAlpha.100"
            position="relative"
            overflow="hidden"
          >
            {/* Ambient Background Glow */}
            <Box
              position="absolute"
              top="-20%"
              right="-20%"
              w="200px"
              h="200px"
              bg="brand"
              filter="blur(100px)"
              opacity="0.05"
            />

            <form onSubmit={openEmail}>
              <VStack gap={6}>
                <VStack align="flex-start" gap={2} w="full">
                  <label htmlFor="contact-name">Your name</label>
                  <Input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    required
                    bg="whiteAlpha.50"
                    border="1px solid"
                    borderColor="whiteAlpha.500"
                    _focus={{ borderColor: "brand" }}
                  />
                </VStack>

                <VStack align="flex-start" gap={2} w="full">
                  <label htmlFor="contact-message">Message</label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    required
                    maxLength={1500}
                    rows={6}
                    bg="whiteAlpha.50"
                    border="1px solid"
                    borderColor="whiteAlpha.500"
                    _focus={{ borderColor: "brand" }}
                  />
                </VStack>

                <Button
                  type="submit"
                  w="full"
                  size="lg"
                  bg="brand"
                  color="background"
                  fontWeight="black"
                  _hover={{ bg: "brand.emphasis", boxShadow: "0 0 20px rgba(163, 230, 53, 0.3)" }}
                >
                  Open in my email app
                </Button>
              </VStack>
            </form>
          </Box>
        </SimpleGrid>
      </Container>
    </Box>
  )
}
