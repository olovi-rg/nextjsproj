import { PortableText, type SanityDocument } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { client } from "@/sanity/client";
import Link from "next/link";

const POST_QUERY = `*[_type == "post" && slug.current == $slug][0]{
  title,
  slug,
  publishedAt,
  author->{name},
  mainImage,
  body
}`;

const slug = "what-is-meant-by-lorem-ipsum-in-website";

const post = await client.fetch(POST_QUERY, { slug });


const { projectId, dataset } = client.config();
const urlFor = (source: SanityImageSource) =>
  projectId && dataset
    ? imageUrlBuilder({ projectId, dataset }).image(source)
    : null;

const options = { next: { revalidate: 30 } };

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = await client.fetch<SanityDocument>(POST_QUERY, await params, options);
  const postImageUrl = post.image
    ? urlFor(post.image)?.width(550).height(310).url()
    : null;

  return (
    <main className="min-h-screen flex flex-col">
    {/* Full-width Hero */}
    <div className="w-full bg-black h-[300px] flex items-center justify-center text-center px-4">
      <h1 className="text-4xl md:text-5xl font-bold text-white max-w-3xl">
        {post.title}
      </h1>
    </div>
  
    {/* Post Content */}
    <div className="w-full flex justify-center px-4">
      <article className="prose prose-lg max-w-3xl w-full py-12">
        <Link href="/blog" className="inline-flex items-center mb-8 gap-2 px-4 py-2 mt-6 text-white bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full shadow-lg hover:from-purple-600 hover:to-indigo-700 transition-all duration-300 ease-in-out">
          ← Back to posts
        </Link>
  
        {postImageUrl && (
          <img
            src={postImageUrl}
            alt={post.title}
            className="w-full rounded-xl shadow-lg mb-8"
          />
        )}
  
        <h1 className="text-3xl md:text-4xl font-bold mb-6">{post.title}</h1>
        <p className="text-gray-500 mb-6">
  Published: {new Date(post.publishedAt).toLocaleDateString()}
  {post.author?.name && (
    <>
      <span> | Author: {post.author.name}</span>
    </>
  )}
</p>


  
        {Array.isArray(post.body) && <PortableText value={post.body} />}
      </article>
    </div>
  </main>
  
  );
}