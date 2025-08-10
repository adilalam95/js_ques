async function throttle(tasks, limit) {
  const results = [];
  const executing = [];
  
  // Start initial batch up to limit
  for (let i = 0; i < Math.min(limit, tasks.length); i++) {
    const promise = tasks[i]().then(result => {
      // When a task completes, remove it from executing
      executing.splice(executing.indexOf(promise), 1);
      results.push(result);
      return result;
    });
    executing.push(promise);
  }
  
  // Process remaining tasks
  for (let i = limit; i < tasks.length; i++) {
    // Wait for any executing task to complete
    await Promise.race(executing);
    // Start next task
    const promise = tasks[i]().then(result => {
      executing.splice(executing.indexOf(promise), 1);
      results.push(result);
      return result;
    });
    executing.push(promise);
  }
  
  // Wait for all remaining tasks to complete
  await Promise.all(executing);
  return results;
}

function task(time) {
  return () => {
    return new Promise(resolve => setTimeout(() => {
      console.log(`Task ${time}ms completed`);
      resolve(time);
    }, time));
  };
}

const tasks = [
  task(1000),
  task(2000),
  task(3000),
  task(4000),
  task(5000),
];

(async () => {
  const results = await throttle(tasks, 2);
  console.log(results);
})();