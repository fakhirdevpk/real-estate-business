<script lang="ts">
  let value: number = $state(0);
</script>

<div class="counter">
  <!-- negative -->
  <div class="counter-positive">
    <button onclick={() => (value -= 1)}> -1 </button>
  </div>
  <!-- valueer -->
  <div class="counter-box">
    <span>
      {value}
    </span>
  </div>
  <!-- positive -->
  <div class="counter-positive">
    <button onclick={() => value++}> +1 </button>
  </div>
</div>
