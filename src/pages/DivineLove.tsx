import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import divineLoveImg from "@/assets/divine_love_cover.jpg";

const divineLoveChapters = [
  {
    title: "Chapter 1: The Night I Was Born Again",
    downloadUrl: "/divine-love/Chapter-1.pdf",
  },
  {
    title: "Chapter 2: Allah's Names of Beauty",
    downloadUrl: "/divine-love/Chapter-2.pdf",
  },
  {
    title: "Chapter 3: Ar-Rahman's Boundless Generosity",
    downloadUrl: "/divine-love/Chapter-3.pdf",
  },
  {
    title: "Chapter 4: The Qualities Al-Wadud Loves in His Servants",
    downloadUrl: "/divine-love/Chapter-4.pdf",
  },
  {
    title: "Chapter 5: The Prophet of Divine Love",
    downloadUrl: "/divine-love/Chapter-5.pdf",
  },
  {
    title: "Chapter 6: Following the Path of the Prophet (SAW)",
    downloadUrl: "/divine-love/Chapter-6.pdf",
  },
  {
    title: "Chapter 7: My Journey of Discovering Ar-Raheem's Gifts",
    downloadUrl: "/divine-love/Chapter-7.pdf",
  },
  {
    title: "Chapter 8: Expressing My Love for Al-Wadud",
    downloadUrl: "/divine-love/Chapter-8.pdf",
  },
  {
    title: "Chapter 9: The Eternal Spring",
    downloadUrl: "/divine-love/Chapter-9.pdf",
  },
];

const DivineLove = () => {
  return (
    <Layout>
      <PageHeader
        title="Divine Love"
        subtitle="AL-WADUD — My Journey With Divine Love, by Prof. Zin Eddine Dadach"
        verse={{
          text: "Allah will bring forth a people He will love and who will love Him.",
          reference: "Quran 5:54"
        }}
      />

      <section className="py-12">
        <div className="container">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="flex justify-center">
              <img
                src={divineLoveImg}
                alt="Divine Love — mosque under the crescent moon, with Quran and lantern"
                className="w-full max-w-2xl rounded-lg shadow-lg border-2 border-primary/20"
              />
            </div>

            <div className="space-y-6">
              <h2 className="font-heading text-2xl font-bold text-foreground text-center">
                Chapters
              </h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {divineLoveChapters.map((chapter) => (
                  <Card
                    key={chapter.title}
                    className="border-2 border-border/50 hover:border-primary/30 transition-all islamic-shadow group"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start gap-2">
                        <Heart className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <CardTitle className="font-heading text-sm leading-snug">
                          {chapter.title}
                        </CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Button
                        asChild
                        className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-medium shadow-md hover:shadow-lg transition-all"
                      >
                        <a
                          href={chapter.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2"
                        >
                          <Download className="h-4 w-4" />
                          Download PDF
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default DivineLove;
