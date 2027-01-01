"use client"

import { Box, Container, Flex, HStack, IconButton, Link, Menu, Portal, Text } from "@chakra-ui/react"
import { motion, useScroll, useTransform } from "framer-motion"
import NextLink from "next/link"
import { useEffect, useState } from "react"
import { LuInstagram, LuLinkedin, LuMenu } from "react-icons/lu"
import { OutSystemsIcon } from "@/components/OutSystemsIcon"
import { Tooltip } from "@/components/ui/tooltip"
import { portfolioData } from "@/data/portfolio"

const socialLinks = [
  { name: "LinkedIn", href: portfolioData.linkedin, icon: LuLinkedin },
  { name: "OutSystems", href: portfolioData.outsystems, icon: OutSystemsIcon },
  { name: "Instagram", href: portfolioData.instagram, icon: LuInstagram },
]

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const { scrollY } = useScroll()

  const backgroundColor = useTransform(
    scrollY,
    [0, 50],
    ["rgba(19, 19, 24, 0)", "rgba(19, 19, 24, 0.8)"]
  )

  const borderBottom = useTransform(
    scrollY,
    [0, 50],
    ["1px solid rgba(255, 255, 255, 0)", "1px solid rgba(163, 230, 53, 0.1)"]
  )

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50)
    })
  }, [scrollY])

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/#about" },
    { name: "Projects", href: "/#projects" },
    { name: "Experience", href: "/#experience" },
    { name: "Contact", href: "/#contact" },
  ]

  return (
    <Box
      as={motion.nav}
      style={{
        backgroundColor: backgroundColor as any,
        borderBottom: borderBottom as any
      }}
      position="fixed"
      top="0"
      left="0"
      right="0"
      zIndex="1000"
      backdropFilter="blur(12px)"
      transition="all 0.3s ease"
      py={isScrolled ? 3 : 5}
    >
      <Container maxW="7xl">
        <Flex justify="space-between" align="center">
          <Link
            as={NextLink}
            href="/"
            _hover={{ textDecoration: "none" }}
          >
            <Box position="relative" role="group">
              <Text
                fontSize="2xl"
                fontWeight="black"
                color="brand"
                fontFamily="mono"
                letterSpacing="tighter"
                _groupHover={{ textShadow: "0 0 10px {colors.brand.400}" }}
                transition="all 0.3s"
              >
                SUDEEP.DEV
              </Text>
            </Box>
          </Link>

          <HStack gap={8} display={{ base: "none", lg: "flex" }}>
            {navLinks.map((link) => (
              <Link
                as={NextLink}
                key={link.name}
                href={link.href}
                fontSize="sm"
                fontWeight="medium"
                color="foreground.muted"
                _hover={{ color: "brand" }}
                transition="color 0.2s"
              >
                {link.name}
              </Link>
            ))}

          </HStack>

          <HStack gap={3}>
            <a
              href="/resume.pdf"
              download="Sudeep_Resume.pdf"
              style={{ textDecoration: "none" }}
            >
              <Box
                px={4}
                py={1.5}
                borderRadius="sm"
                border="1px solid"
                borderColor="brand"
                color="brand"
                fontSize="xs"
                fontWeight="bold"
                fontFamily="mono"
                cursor="pointer"
                _hover={{ bg: "brand/10" }}
                transition="all 0.2s"
              >
                RESUME
              </Box>
            </a>

            <HStack gap={0} display={{ base: "none", lg: "flex" }}>
              {socialLinks.map(({ name, href, icon: SocialIcon }) => (
                <Tooltip key={name} content={name} openDelay={150} showArrow>
                  <Link
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} (opens in a new tab)`}
                    boxSize="11"
                    justifyContent="center"
                    color="foreground.muted"
                    _hover={{ color: "brand" }}
                    transition="color 0.2s"
                  >
                    <SocialIcon size={20} />
                  </Link>
                </Tooltip>
              ))}
            </HStack>

            <Menu.Root positioning={{ placement: "bottom-end" }}>
              <Menu.Trigger asChild>
                <IconButton
                  display={{ base: "inline-flex", lg: "none" }}
                  aria-label="Open navigation menu"
                  variant="ghost"
                  color="white"
                  boxSize="11"
                  _hover={{ bg: "whiteAlpha.100" }}
                  _expanded={{ bg: "whiteAlpha.100" }}
                >
                  <LuMenu />
                </IconButton>
              </Menu.Trigger>
              <Portal>
                <Menu.Positioner>
                  <Menu.Content bg="background.subtle" minW="48">
                    {navLinks.map((link) => (
                      <Menu.Item key={link.name} value={link.name} minH="11" fontSize="md" asChild>
                        <NextLink href={link.href}>{link.name}</NextLink>
                      </Menu.Item>
                    ))}
                    <Menu.Separator />
                    {socialLinks.map(({ name, href, icon: SocialIcon }) => (
                      <Menu.Item key={name} value={name} minH="11" fontSize="md" asChild>
                        <a href={href} target="_blank" rel="noopener noreferrer">
                          <SocialIcon /> {name}
                        </a>
                      </Menu.Item>
                    ))}
                  </Menu.Content>
                </Menu.Positioner>
              </Portal>
            </Menu.Root>
          </HStack>
        </Flex>
      </Container>
    </Box>
  )
}
