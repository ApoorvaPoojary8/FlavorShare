import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Heart, Clock3, Users, ChefHat, Sparkles } from "lucide-react";

const recipes = [
  { name: "Sunday Berry Pancakes", category: "Breakfast", time: "20 min", image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=900&q=85" },
  { name: "Creamy Tuscan Pasta", category: "Dinner", time: "35 min", image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85" },
  { name: "Chocolate Berry Tart", category: "Dessert", time: "45 min", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5efe5] text-[#34231b]">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-12">
        <a href="#" className="text-2xl font-black tracking-tight">FLAVOR<span className="text-[#8b4b2f]">SHARE</span><span className="ml-1 text-xs font-normal tracking-[.2em]">®</span></a>
        <nav className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-[.15em] md:flex">
          <a href="#home" className="hover:text-[#8b4b2f]">Home</a><a href="#discover" className="hover:text-[#8b4b2f]">Discover</a><a href="#community" className="hover:text-[#8b4b2f]">Community</a><a href="#about" className="hover:text-[#8b4b2f]">About</a>
        </nav>
        <Button className="rounded-full bg-[#81472f] px-6 text-[#fff8ed] hover:bg-[#633522]">Share a Recipe <ArrowRight className="ml-2 h-4 w-4" /></Button>
      </header>

      <section id="home" className="mx-auto max-w-7xl px-4 md:px-12">
        <div className="relative grid min-h-[600px] overflow-hidden rounded-[2rem] bg-[#e9ddcd] md:grid-cols-[1fr_1.15fr]">
          <div className="relative z-10 flex flex-col justify-center px-8 py-16 md:px-14 lg:px-20">
            <Badge className="mb-6 w-fit border-[#c9a98d] bg-[#f7eee3] text-[#75442c] hover:bg-[#f7eee3]">A COMMUNITY FOR FOOD LOVERS</Badge>
            <h1 className="max-w-xl text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">Recipes made<br />to <span className="font-serif italic text-[#8b4b2f]">share.</span></h1>
            <p className="mt-6 max-w-md text-base leading-7 text-[#765e4f]">Discover the dishes people love, bring your own flavors to the table, and make every meal a little more meaningful.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Button size="lg" className="rounded-full bg-[#81472f] px-7 hover:bg-[#633522]">Explore Recipes <ArrowRight className="ml-2 h-4 w-4" /></Button><Button size="lg" variant="outline" className="rounded-full border-[#b99b83] bg-transparent text-[#583827] hover:bg-[#e4d5c4]">Our Community</Button></div>
            <div className="mt-10 flex items-center gap-3 text-sm text-[#795f4d]"><div className="flex -space-x-2"><span className="h-8 w-8 rounded-full border-2 border-[#e9ddcd] bg-[#c98d65]"/><span className="h-8 w-8 rounded-full border-2 border-[#e9ddcd] bg-[#a4a078]"/><span className="h-8 w-8 rounded-full border-2 border-[#e9ddcd] bg-[#d4b5a0]"/></div><span>Made with love by food lovers everywhere</span></div>
          </div>
          <div className="relative min-h-[420px] md:min-h-full">
            <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-2 p-3 md:gap-3 md:p-5">
              <div className="row-span-2 overflow-hidden rounded-[1.5rem]"><img className="h-full w-full object-cover" src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1000&q=85" alt="Fresh colorful food" /></div>
              <div className="overflow-hidden rounded-[1.5rem]"><img className="h-full w-full object-cover" src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=85" alt="Fresh ingredients" /></div>
              <div className="overflow-hidden rounded-[1.5rem]"><img className="h-full w-full object-cover" src="https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=85" alt="Dessert" /></div>
            </div>
            <div className="absolute bottom-8 left-8 rounded-2xl bg-[#f5efe5]/90 p-4 shadow-sm backdrop-blur"><p className="font-serif text-xl italic">Good food brings us together.</p><p className="mt-1 text-xs uppercase tracking-widest text-[#8b4b2f]">Every recipe has a story</p></div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-20 text-center md:px-12">
        <Sparkles className="mx-auto mb-4 h-6 w-6 text-[#9a684a]" /><p className="text-xs font-semibold uppercase tracking-[.25em] text-[#94644a]">A little taste of togetherness</p><h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">Why FlavorShare?</h2><p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[#806957]">More than a recipe collection—it's a place to celebrate home cooking, creativity, and the joy of sharing a good meal.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[{icon:ChefHat,title:"Share your recipes",desc:"Pass along your favorite family recipes and kitchen creations to the community."},{icon:Sparkles,title:"Discover new flavors",desc:"Find inspiration from cuisines, ingredients, and cooks from around the world."},{icon:Users,title:"Cook together",desc:"Connect through food, save your favorites, and inspire someone else's next meal."}].map((item)=><Card key={item.title} className="border-[#e3d5c5] bg-[#f9f4ec] shadow-none"><CardContent className="p-8"><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#eadbca] text-[#82492f]"><item.icon className="h-5 w-5"/></div><h3 className="mt-5 text-xl font-semibold">{item.title}</h3><p className="mt-3 text-sm leading-6 text-[#806957]">{item.desc}</p></CardContent></Card>)}
        </div>
      </section>

      <section id="discover" className="bg-[#e9ddcd] py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-xs font-semibold uppercase tracking-[.25em] text-[#94644a]">From the community</p><h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">Recipes worth sharing</h2></div><Button variant="outline" className="rounded-full border-[#b99b83] bg-transparent text-[#583827]">View all recipes <ArrowRight className="ml-2 h-4 w-4"/></Button></div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">{recipes.map((recipe)=><Card key={recipe.name} className="group overflow-hidden rounded-2xl border-[#dcc9b6] bg-[#f8f2e9] shadow-none"><div className="relative h-64 overflow-hidden"><img src={recipe.image} alt={recipe.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"/><Button size="icon" variant="secondary" className="absolute right-4 top-4 rounded-full bg-[#f8f2e9]/90"><Heart className="h-4 w-4"/></Button></div><CardContent className="p-5"><div className="flex items-center justify-between"><Badge variant="secondary" className="bg-[#eadbca] text-[#74452f]">{recipe.category}</Badge><span className="flex items-center gap-1 text-xs text-[#806957]"><Clock3 className="h-3.5 w-3.5"/>{recipe.time}</span></div><h3 className="mt-3 text-xl font-semibold">{recipe.name}</h3><div className="mt-4 flex items-center justify-between text-sm text-[#806957]"><span>Shared by the community</span><ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1"/></div></CardContent></Card>)}</div>
        </div>
      </section>

      <section id="community" className="mx-auto max-w-7xl px-6 py-20 md:px-12"><div className="overflow-hidden rounded-[2rem] bg-[#75412c] px-8 py-14 text-center text-[#fff4e8] md:px-20"><p className="text-xs font-semibold uppercase tracking-[.25em] text-[#e3c6a8]">Pull up a chair</p><h2 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold leading-tight md:text-5xl">Your kitchen story belongs here.</h2><p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-[#ead6c2]">Join a community that believes the best recipes are the ones we share.</p><Button size="lg" className="mt-8 rounded-full bg-[#f5efe5] px-8 text-[#75412c] hover:bg-white">Join FlavorShare <ArrowRight className="ml-2 h-4 w-4"/></Button></div></section>
      <footer className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-[#dfd1c1] px-6 py-8 text-sm text-[#806957] md:flex-row md:items-center md:justify-between md:px-12"><p className="font-semibold tracking-tight text-[#34231b]">FLAVOR<span className="text-[#8b4b2f]">SHARE</span></p><p>Made for food lovers. Shared with love. © 2026 FlavorShare.</p></footer>
    </main>
  );
}
