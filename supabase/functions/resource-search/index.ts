import "@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "supabase";

declare const Supabase: {
  ai: {
    Session: new (model: string) => {
      run(
        input: string,
        options?: {
          mean_pool?: boolean;
          normalize?: boolean;
        }
      ): Promise<number[]>;
    };
  };
};

const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const backfillSecret = Deno.env.get('BACKFILL_SECRET');

const supabase = createClient(
  supabaseUrl,
  serviceKey
);

const model = new Supabase.ai.Session('gte-small');

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type, x-backfill-secret',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

interface Resource {
  name: string | null;
  description: string | null;
  category: string | null;
  location: string | null;
  service_area: string | null;
  eligibility: string | null;
  education_level: string | null;
  application_instructions: string | null;
}

function resourceText(resource: Resource): string {
  return [
    resource.name,
    resource.description,
    resource.category,
    resource.location,
    resource.service_area,
    resource.eligibility,
    resource.education_level,
    resource.application_instructions
  ]
    .filter(Boolean)
    .join('. ');
}

// Generate a 384-dimensional embedding
async function generateEmbedding(text: string) {
  const result = await model.run(text, {
    mean_pool: true,
    normalize: true
  });

  return Array.from(result);
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', {
      headers: corsHeaders
    });
  }

  try {
    const body = await req.json();

    // BACKFILL: Generate embeddings for existing resources
    if (body.action === 'backfill') {

      if (
        !backfillSecret ||
        req.headers.get('x-backfill-secret') !== backfillSecret
      ) {
        return Response.json(
          { error: 'Unauthorized' },
          { status: 401, headers: corsHeaders }
        );
      }

      const { data: resources, error } = await supabase
        .from('resources')
        .select(`
                    id,
                    name,
                    description,
                    category,
                    location,
                    service_area,
                    eligibility,
                    education_level,
                    application_instructions
                `);

      if (error) throw error;

      let processed = 0;

      for (const resource of resources || []) {
        const text = resourceText(resource);
        const embedding = await generateEmbedding(text);

        const { error: updateError } = await supabase
          .from('resources')
          .update({
            embedding: JSON.stringify(embedding)
          })
          .eq('id', resource.id);

        if (updateError) throw updateError;

        processed++;
      }

      return Response.json(
        {
          success: true,
          processed
        },
        { headers: corsHeaders }
      );
    }

    // SEARCH: Generate embedding for user's query
    const query = String(body.query || '').trim();

    if (!query || query.length > 500) {
      return Response.json(
        { error: 'Enter a search query of up to 500 characters.' },
        { status: 400, headers: corsHeaders }
      );
    }

    const queryEmbedding = await generateEmbedding(query);

    // Execute hybrid database search
    const { data, error } = await supabase.rpc(
      'hybrid_search_resources',
      {
        query_text: query,
        query_embedding: JSON.stringify(queryEmbedding),
        match_count: 30
      }
    );

    if (error) throw error;

    return Response.json(
      {
        success: true,
        results: data || []
      },
      { headers: corsHeaders }
    );


  }  catch (error) {
  console.error("RESOURCE SEARCH FAILURE:", error);

  return Response.json(
    { error: "Resource search failed. Check function logs." },
    { status: 500, headers: corsHeaders }
  );
}

});
