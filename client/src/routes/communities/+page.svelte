<script>
  import CommunityList from "$lib/components/communities/CommunityList.svelte";
  let communities = [
    { id: 1, name: 'Developers Hub', description: 'A place for developers' },
    { id: 2, name: 'Design Factory', description: 'Creative minds meet here' },
    { id: 3, name: 'Startup Workshop', description: 'Where ideas become reality' }
  ];
</script>

<CommunityList />