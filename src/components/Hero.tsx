import { Button, Box, Container, Heading, Stack, Text } from "@chakra-ui/react"
import { RoleTyper } from "@/components/RoleTyper"
import { SignalField } from "@/components/SignalField"
import { portfolioData } from "@/data/portfolio"

const [firstName, lastName] = portfolioData.name.split(" ")

export const Hero = () => (
  <Box as="section" pt={{ base: "32", md: "48" }} pb={{ base: "16", md: "24" }} position="relative">
    <SignalField />
    <Container maxW="7xl" className="enter" position="relative">
      <Heading
        as="h1"
        fontSize="clamp(3rem, 11vw, 9rem)"
        fontWeight="bold"
        lineHeight="0.95"
        letterSpacing="-0.045em"
      >
        <Box as="span" className="float">{firstName}</Box>{" "}
        <Box as="span" className="float" color="brand">{lastName}</Box>
      </Heading>
      <RoleTyper />
      <Text
        mt={3}
        maxW="2xl"
        fontSize={{ base: "lg", md: "2xl" }}
        lineHeight="1.4"
        textWrap="pretty"
      >
        I build web, mobile and enterprise apps, with AI that takes over the manual work.
      </Text>
      <Text mt={4} color="foreground.muted" fontSize="lg">
        Available for new opportunities
      </Text>

      <Stack direction={{ base: "column", sm: "row" }} gap={4} mt={10}>
        <Button
          asChild
          size="xl"
          bg="brand"
          color="background"
          fontWeight="bold"
          px={8}
          _hover={{ bg: "brand.emphasis" }}
        >
          <a href="#projects">View projects</a>
        </Button>
        <Button
          asChild
          size="xl"
          variant="outline"
          borderColor="whiteAlpha.500"
          color="white"
          px={8}
          _hover={{ borderColor: "brand", bg: "whiteAlpha.100", color: "brand" }}
        >
          <a href={`mailto:${portfolioData.email}`}>Get in touch</a>
        </Button>
      </Stack>
    </Container>
  </Box>
)
