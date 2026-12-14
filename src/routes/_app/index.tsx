import { createFileRoute, useLoaderData } from "@tanstack/react-router";
import { Footer } from "@/components/footer";
import { Separator } from "@/components/ui/separator";
import { Timeline } from "@/components/ui/timeline";
import { formatStars, getOpenBotStars } from "@/lib/github";

export const Route = createFileRoute("/_app/")({
  loader: async () => ({ stars: await getOpenBotStars() }),
  component: HomeComponent,
});

function HomeComponent() {
  const { stars } = useLoaderData({ from: "/_app/" });
  return (
    <div className="relative z-0 w-full bg-background">
      <div className="relative z-10 w-full bg-background">
        <div className="relative z-10 mx-auto grid min-h-[100dvh] w-full max-w-screen-2xl grid-cols-6 gap-5 bg-background px-7 pt-20 pb-32 sm:px-8 md:grid-cols-12 md:px-10 md:pt-52 lg:px-20">
          <div className="col-start-1 col-end-7 md:col-start-4 md:col-end-12 lg:col-end-10">
            <h1 className="-mt-2 font-serif text-4xl leading-snug">
              Building systems
              <br className="hidden md:block" />
              <span className="block md:hidden"> </span>
              that make products shine.
            </h1>
            <div className="mt-16">
              <p className="text-pretty text-muted-foreground">
                I&apos;m a product engineer with ~10 years of experience.
                Currently helping companies build better with AI at{" "}
                <a
                  className="underline"
                  href="https://copilotkit.ai"
                  rel="noopener"
                  target="_blank"
                >
                  CopilotKit
                </a>
                .
              </p>
              <Separator className="my-32" />
              <h2 className="text-xl">Projects</h2>
              <div className="mt-10 flex items-start gap-4">
                <a
                  href="https://open.bot"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="flex size-12 items-center justify-center rounded-lg bg-muted">
                    {/* biome-ignore lint/performance/noImgElement: static asset, not a Next.js app */}
                    <img
                      alt="OpenBot logo"
                      height={40}
                      src="/openbot.png"
                      width={40}
                    />
                  </span>
                </a>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3>
                      <a
                        className="hover:underline"
                        href="https://open.bot"
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        OpenBot
                      </a>{" "}
                      -{" "}
                      <span className="text-muted-foreground">Co-Creator</span>
                    </h3>
                    <a
                      className="shrink-0 text-muted-foreground text-sm"
                      href="https://github.com/CopilotKit/OpenBot"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {formatStars(stars)} ★
                    </a>
                  </div>
                  <p className="mt-1 text-pretty text-muted-foreground text-sm">
                    An open, self-hostable alternative to closed AI bots: any
                    agent, any model, any tool.
                  </p>
                </div>
              </div>
              <h2 className="mt-32 text-xl">Experience</h2>
              <div className="mt-10">
                <Timeline />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 h-7 w-full translate-y-[50%] rounded-b-xl bg-background" />
      </div>
      <Footer />
    </div>
  );
}
