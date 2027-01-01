import { Box, Flex, Grid, Heading, Link, Text, VStack } from "@chakra-ui/react"
import { LuArrowUpRight } from "react-icons/lu"
import { portfolioData, type Project } from "@/data/portfolio"

const ProjectLink = ({ title, link }: { title: string; link: NonNullable<Project["link"]> }) => (
  <Link
    href={link.href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`${link.label}: ${title} (opens in a new tab)`}
    color="brand"
    fontSize="sm"
    fontWeight="medium"
    minH="11"
  >
    {link.label} <LuArrowUpRight aria-hidden />
  </Link>
)

const Tags = ({ tags }: { tags: string[] }) => (
  <Flex as="ul" listStyleType="none" wrap="wrap" columnGap={5} rowGap={2} aria-label="Technologies">
    {tags.map((tag) => (
      <Text as="li" key={tag} fontSize="xs" fontFamily="mono" color="foreground.muted">
        {tag}
      </Text>
    ))}
  </Flex>
)

const Flow = ({ steps }: { steps: string[] }) => (
  <Flex as="ol" listStyleType="none" direction={{ base: "column", md: "row" }} w="full" aria-label="How it works">
    {steps.map((step, idx) => (
      <Flex
        as="li"
        key={step}
        direction={{ base: "column", md: "row" }}
        align="center"
        flex={{ md: idx === 0 ? "0 1 auto" : "1 1 auto" }}
      >
        {idx > 0 && (
          <Box
            aria-hidden
            bg="whiteAlpha.500"
            w={{ base: "1px", md: "auto" }}
            h={{ base: 5, md: "1px" }}
            minW={{ md: 4 }}
            flex={{ md: 1 }}
          />
        )}
        <Text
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
)

const CaseStudy = ({ title, tags, link, study }: Project & { study: NonNullable<Project["caseStudy"]> }) => (
  <Grid
    as="article"
    templateColumns={{ base: "minmax(0, 1fr)", lg: "minmax(0, 1fr) minmax(0, 2fr)" }}
    gap={{ base: 6, lg: 12 }}
    py={{ base: 12, md: 16 }}
    borderTop="1px solid"
    borderColor="whiteAlpha.200"
  >
    <VStack align="flex-start" gap={3}>
      <Heading as="h3" fontSize={{ base: "2xl", md: "3xl" }} lineHeight="1.15" fontWeight="bold" letterSpacing="tight">
        {title}
      </Heading>
      {link && <ProjectLink title={title} link={link} />}
    </VStack>

    <VStack align="stretch" gap={8}>
      <Flow steps={study.flow} />
      <Grid as="dl" templateColumns={{ base: "minmax(0, 1fr)", md: "repeat(2, minmax(0, 1fr))" }} gap={8}>
        <Box>
          <Text as="dt" fontWeight="semibold" mb={2}>The problem</Text>
          <Text as="dd" color="foreground.muted" lineHeight="tall">{study.problem}</Text>
        </Box>
        <Box>
          <Text as="dt" fontWeight="semibold" mb={2}>What I built</Text>
          <Text as="dd" color="foreground.muted" lineHeight="tall">{study.built}</Text>
        </Box>
        <Box gridColumn={{ md: "1 / -1" }}>
          <Text as="dt" fontWeight="semibold" mb={2}>The result</Text>
          <Text as="dd" color="brand" fontSize={{ base: "lg", md: "xl" }} fontWeight="medium">{study.result}</Text>
        </Box>
      </Grid>
      <Tags tags={tags} />
    </VStack>
  </Grid>
)

const ProjectRow = (project: Project) => (
  <Grid
    as="li"
    templateColumns={{ base: "minmax(0, 1fr)", lg: "minmax(0, 1fr) minmax(0, 2fr)" }}
    columnGap={12}
    rowGap={3}
    py={6}
    borderTop="1px solid"
    borderColor="whiteAlpha.200"
  >
    <Box>
      <Heading as="h4" fontSize="lg" fontWeight="semibold">{project.title}</Heading>
      {project.link && <ProjectLink title={project.title} link={project.link} />}
    </Box>
    <VStack align="flex-start" gap={3}>
      <Text color="foreground.muted" lineHeight="tall">{project.description}</Text>
      <Tags tags={project.tags} />
    </VStack>
  </Grid>
)

export const ProjectList = () => {
  const { projects } = portfolioData
  const others = projects.filter((project) => !project.caseStudy)
  const groups = [
    { heading: "More client and company work", items: others.filter((project) => !project.personal) },
    { heading: "Personal projects", items: others.filter((project) => project.personal) },
  ]

  return (
    <Box w="full">
      {projects.map((project) =>
        project.caseStudy ? <CaseStudy key={project.title} {...project} study={project.caseStudy} /> : null
      )}

      {groups.map(({ heading, items }) => (
        <Box key={heading} mt={{ base: 8, md: 12 }}>
          <Heading as="h3" fontSize="2xl" fontWeight="bold" letterSpacing="tight" mb={6}>
            {heading}
          </Heading>
          <Box as="ul" listStyleType="none">
            {items.map((project) => (
              <ProjectRow key={project.title} {...project} />
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  )
}
