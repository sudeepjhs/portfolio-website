"use client"

import { Box, Container, Flex, HStack, Link, SimpleGrid, Text, VStack } from "@chakra-ui/react"
import { LuGithub, LuInstagram, LuLinkedin, LuMail } from "react-icons/lu"
import { OutSystemsIcon } from "@/components/OutSystemsIcon"
import { Tooltip } from "@/components/ui/tooltip"
import { portfolioData } from "@/data/portfolio"

const socialLinks = [
  { name: "GitHub", href: portfolioData.github, icon: LuGithub },
  { name: "LinkedIn", href: portfolioData.linkedin, icon: LuLinkedin },
  { name: "OutSystems", href: portfolioData.outsystems, icon: OutSystemsIcon },
  { name: "Instagram", href: portfolioData.instagram, icon: LuInstagram },
  { name: "Email", href: `mailto:${portfolioData.email}`, icon: LuMail },
]

export const Footer = () => {
  return (
    <Box as="footer" py={20} borderTop="1px solid" borderColor="whiteAlpha.100">
      <Container maxW="7xl">
        <SimpleGrid columns={{ base: 1, md: 3 }} gap={12}>
          <VStack align="flex-start" gap={6}>
            <Text
              fontSize="2xl"
              fontWeight="bold"
              color="brand"
              fontFamily="mono"
            >
              {portfolioData.name.split(' ')[0].toUpperCase()}.DEV
            </Text>
            <Text color="whiteAlpha.600" fontSize="sm" lineHeight="tall">
              {portfolioData.about}
            </Text>
            <HStack gap={4}>
              {socialLinks.map(({ name, href, icon: SocialIcon }) => (
                <Tooltip key={name} content={name} openDelay={150} showArrow>
                  <Link
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    aria-label={name}
                    color="whiteAlpha.600"
                    _hover={{ color: "brand" }}
                  >
                    <SocialIcon size={20} />
                  </Link>
                </Tooltip>
              ))}
            </HStack>
          </VStack>

          <VStack align="flex-start" gap={4}>
            <Text fontWeight="bold" fontSize="md">Navigation</Text>
            <Link href="/" color="whiteAlpha.600" _hover={{ color: "brand" }}>Home</Link>
            <Link href="/#projects" color="whiteAlpha.600" _hover={{ color: "brand" }}>Projects</Link>
            <Link href="/#about" color="whiteAlpha.600" _hover={{ color: "brand" }}>About</Link>
            <Link href="/#contact" color="whiteAlpha.600" _hover={{ color: "brand" }}>Contact</Link>
          </VStack>

          <VStack align="flex-start" gap={4}>
            <Text fontWeight="bold" fontSize="md">Contact</Text>
            <Text color="whiteAlpha.600" fontSize="sm">{portfolioData.email}</Text>
            <Text color="whiteAlpha.600" fontSize="sm">Indore, India</Text>
          </VStack>
        </SimpleGrid>

        <Flex
          mt={20}
          pt={8}
          borderTop="1px solid"
          borderColor="whiteAlpha.50"
          justify="space-between"
          align="center"
          direction={{ base: "column", md: "row" }}
          gap={4}
        >
          <Text color="whiteAlpha.400" fontSize="xs">
            © {new Date().getFullYear()} Sudeep Agarwal. All rights reserved.
          </Text>
        </Flex>
      </Container>
    </Box>
  )
}
