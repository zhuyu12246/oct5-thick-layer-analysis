sudo docker run \
    --gpus all \
    -it --rm\
    --shm-size=16g \
     --net=host \
    api-opti-dockerfile-optovue-5level:v0.10