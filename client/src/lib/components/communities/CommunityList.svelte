<script>
    import { useCommunityState } from "$lib/states/communityState.svelte.js";
    let communityState = useCommunityState();
</script>

<h1>Communities</h1>
<ul>
  {#each communityState.communities as community}
    <li><h2><a href="/communities/{community.id}">{community.name}</a></h2><p>{community.description}</p></li>
    {/each}
</ul>