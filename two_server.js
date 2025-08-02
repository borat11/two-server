const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Mapping Functions
function mapArrivalTime(rda) {
  if (rda <= 25) return 1;
  else if (rda <= 65) return 2;
  else if (rda <= 85) return 3;
  else return 4;
}

function mapServiceTimeAble(rds) {
  if (rds <= 29) return 2;
  else if (rds <= 57) return 3;
  else if (rds <= 82) return 4;
  else return 5;
}

function mapServiceTimeBaker(rds) {
  if (rds <= 34) return 3;
  else if (rds <= 59) return 4;
  else if (rds <= 79) return 5;
  else return 6;
}

// Main logic
rl.question('Enter the number of customers: ', (num_customers_raw) => {
  const num_customers = parseInt(num_customers_raw);

  rl.question('Enter the RDA values for arrival (space separated): ', (rda_input) => {
    const rda_list = rda_input.split(" ").map(val => parseInt(val));

    rl.question('Enter the RDS values for service (space separated): ', (rds_input) => {
      const rds_list = rds_input.split(" ").map(val => parseInt(val));

      let arrival_time = 0;
      let able_end = 0;
      let baker_end = 0;
      let table = [];

      for (let i = 0; i < num_customers; i++) {
        let iat = 0;

        // For first customer
        if (i === 0) {
          arrival_time = 0;
        } else {
          iat = mapArrivalTime(rda_list[i - 1]);
          arrival_time += iat;
        }

        const rds = rds_list[i];
        const st_able = mapServiceTimeAble(rds);
        const st_baker = mapServiceTimeBaker(rds);

        const able_candidate = Math.max(arrival_time, able_end);
        const baker_candidate = Math.max(arrival_time, baker_end);

        let row = {
          Customer: i + 1,
          RDA: i === 0 ? "-" : rda_list[i - 1],
          IAT: i === 0 ? "-" : iat,
          AT: arrival_time,
          RDS: rds,
          Server: "",
          ST: 0,
          Start: 0,
          End: 0,
          WT: 0,     // Waiting time
          TSS: 0     // Total service time including wait
        };

        if (able_candidate <= baker_candidate) {
          row.Server = "Able";
          row.ST = st_able;
          row.Start = able_candidate;
          row.End = able_candidate + st_able;
          row.WT = able_candidate - arrival_time;
          row.TSS = row.WT + st_able;
          able_end = row.End;
        } else {
          row.Server = "Baker";
          row.ST = st_baker;
          row.Start = baker_candidate;
          row.End = baker_candidate + st_baker;
          row.WT = baker_candidate - arrival_time;
          row.TSS = row.WT + st_baker;
          baker_end = row.End;
        }

        table.push(row);
      }

      console.table(table);
      rl.close();
    });
  });
});
